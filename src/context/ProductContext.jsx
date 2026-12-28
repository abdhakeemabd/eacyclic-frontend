'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { productsAPI } from '../utils/api';
import {
  getLocalCatalog,
  normalizeProduct,
  isRealPublicProduct,
  matchLocalProduct,
  isUsableImageUrl,
} from '@/lib/catalog';
import { normalizeCategory, sanitizeProductText } from '@/lib/seo';

const ProductContext = createContext();

const getSortedProducts = (productList) => {
  return [...productList].sort((a, b) => {
    const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
    if (dateB !== dateA) return dateB - dateA;
    return (parseInt(b.id, 10) || 0) - (parseInt(a.id, 10) || 0);
  });
};

export const ProductProvider = ({ children, initialProducts = null }) => {
  const [products, setProducts] = useState(() =>
    Array.isArray(initialProducts) && initialProducts.length > 0
      ? initialProducts.map((p, idx) => normalizeProduct(p, idx))
      : getLocalCatalog()
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const mergeProductsWithLocalAssets = (fetchedProducts) => {
    const localList = getLocalCatalog();
    const matchedLocalIds = new Set();
    const enriched = fetchedProducts.map((fp) => {
      const matched = matchLocalProduct(fp, localList);
      if (matched) matchedLocalIds.add(String(matched.id));

      const localImage = matched?.gallery?.[0] || matched?.image || '';
      const localGallery =
        matched?.gallery?.length > 0 ? matched.gallery : localImage ? [localImage] : [];

      const isExternalUpload =
        typeof fp.image_url === 'string' &&
        (fp.image_url.startsWith('http://') ||
          fp.image_url.startsWith('https://') ||
          fp.image_url.startsWith('data:'));

      const safeRemoteImg = isUsableImageUrl(fp.image_url) ? fp.image_url : '';
      const safeRemoteGallery = Array.isArray(fp.gallery)
        ? fp.gallery.filter(isUsableImageUrl)
        : [];
      const resolvedImage = isExternalUpload ? fp.image_url : localImage || safeRemoteImg || '';
      const resolvedGallery =
        localGallery.length > 0
          ? localGallery
          : safeRemoteGallery.length > 0
          ? safeRemoteGallery
          : resolvedImage
          ? [resolvedImage]
          : [];

      return normalizeProduct({
        ...matched,
        ...fp,
        name: sanitizeProductText(fp.name || fp.title || matched?.name || 'Product'),
        description: sanitizeProductText(fp.description || matched?.description || ''),
        category: normalizeCategory(fp.category || matched?.category),
        image_url: resolvedImage,
        image: resolvedImage,
        gallery: resolvedGallery,
        sizes: Array.isArray(fp.sizes) && fp.sizes.length > 0 ? fp.sizes : matched?.sizes || [],
        colors:
          Array.isArray(fp.colors) && fp.colors.length > 0 ? fp.colors : matched?.colors || [],
        variants:
          Array.isArray(fp.variants) && fp.variants.length > 0
            ? fp.variants
            : matched?.variants || [],
      });
    });

    return { enriched, matchedLocalIds };
  };

  const fetchProducts = useCallback(async () => {
    try {
      setError(null);
      const isAdminRoute =
        typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
      const response = await productsAPI.getAll(isAdminRoute ? { include_inactive: 1 } : {});
      const fetchedProducts = response.data || [];

      if (fetchedProducts.length > 0) {
        const filteredRemote = isAdminRoute
          ? fetchedProducts
          : fetchedProducts.filter(isRealPublicProduct);
        const { enriched } = mergeProductsWithLocalAssets(filteredRemote);
        setProducts(getSortedProducts(enriched));
      } else {
        setProducts(getLocalCatalog());
      }

      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Only refetch immediately on admin routes; storefront already receives fresh ISR data from SSR
    const isAdminRoute =
      typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
    if (isAdminRoute || !initialProducts || initialProducts.length === 0) {
      fetchProducts();
    }
  }, [fetchProducts, initialProducts]);

  const addProduct = async (productData) => {
    try {
      setLoading(true);
      const rawPrice = parseFloat(productData.price) || 0;
      const rawOld =
        productData.oldPrice !== undefined ? productData.oldPrice : productData.old_price;
      const parsedOld =
        rawOld !== null && rawOld !== undefined && rawOld !== ''
          ? parseFloat(rawOld)
          : productData.discount > 0
          ? Math.round((rawPrice * 100) / (100 - parseFloat(productData.discount)))
          : rawPrice > 0
          ? Math.round(rawPrice * 1.2)
          : null;
      const parsedDiscount =
        parseFloat(productData.discount) ||
        (parsedOld && parsedOld > rawPrice
          ? Math.round(((parsedOld - rawPrice) / parsedOld) * 100)
          : 0);

      const payload = {
        name: sanitizeProductText(productData.name || productData.title),
        brand: sanitizeProductText(productData.brand || ''),
        gtin: String(productData.gtin || '').trim(),
        seller_name: sanitizeProductText(productData.seller_name || ''),
        country_of_origin: sanitizeProductText(productData.country_of_origin || ''),
        description: sanitizeProductText(productData.description || ''),
        price: rawPrice,
        old_price: parsedOld,
        oldPrice: parsedOld,
        category: normalizeCategory(productData.category || 'Uncategorized'),
        stock: parseInt(productData.stock, 10) || 0,
        image_url: productData.image || productData.image_url || '',
        discount: parsedDiscount,
        isActive: productData.isActive !== false,
        freeShipping: productData.freeShipping !== undefined ? productData.freeShipping : true,
        gallery: productData.gallery || [],
        sizes: productData.sizes || [],
        colors: productData.colors || [],
        variants: productData.variants || [],
      };

      const response = await productsAPI.create(payload);
      const createdItem = normalizeProduct({
        ...response.data,
        oldPrice: response.data.oldPrice || response.data.old_price || parsedOld,
        old_price: response.data.old_price || response.data.oldPrice || parsedOld,
        discount: response.data.discount || parsedDiscount,
      });
      setProducts((prev) => getSortedProducts([createdItem, ...prev]));
      return { success: true, data: createdItem };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (productId, productData) => {
    try {
      setLoading(true);
      const payload = {};
      if (productData.name !== undefined || productData.title !== undefined)
        payload.name = sanitizeProductText(productData.name || productData.title);
      if (productData.brand !== undefined)
        payload.brand = sanitizeProductText(productData.brand);
      if (productData.gtin !== undefined)
        payload.gtin = String(productData.gtin).trim();
      if (productData.seller_name !== undefined)
        payload.seller_name = sanitizeProductText(productData.seller_name);
      if (productData.country_of_origin !== undefined)
        payload.country_of_origin = sanitizeProductText(productData.country_of_origin);
      if (productData.description !== undefined)
        payload.description = sanitizeProductText(productData.description);
      if (productData.price !== undefined) payload.price = parseFloat(productData.price) || 0;
      if (productData.oldPrice !== undefined || productData.old_price !== undefined) {
        const rawOld =
          productData.oldPrice !== undefined ? productData.oldPrice : productData.old_price;
        const val = rawOld !== null && rawOld !== '' ? parseFloat(rawOld) : null;
        payload.old_price = val;
        payload.oldPrice = val;
      }
      if (productData.category !== undefined)
        payload.category = normalizeCategory(productData.category);
      if (productData.stock !== undefined) payload.stock = parseInt(productData.stock, 10) || 0;
      if (productData.image !== undefined || productData.image_url !== undefined)
        payload.image_url = productData.image || productData.image_url;
      if (productData.discount !== undefined)
        payload.discount = parseFloat(productData.discount) || 0;
      if (productData.isActive !== undefined) payload.isActive = productData.isActive;
      if (productData.freeShipping !== undefined) payload.freeShipping = productData.freeShipping;
      if (productData.gallery !== undefined) payload.gallery = productData.gallery;
      if (productData.sizes !== undefined) payload.sizes = productData.sizes;
      if (productData.colors !== undefined) payload.colors = productData.colors;
      if (productData.variants !== undefined) payload.variants = productData.variants;

      let updatedItem;
      try {
        const response = await productsAPI.update(productId, payload);
        const data = response?.data || {};
        updatedItem = normalizeProduct({
          ...payload,
          ...data,
          id: data.id || productId,
          variants: payload.variants !== undefined ? payload.variants : data.variants,
        });
      } catch {
        updatedItem = normalizeProduct({
          ...payload,
          id: productId,
          variants: payload.variants,
        });
      }

      setProducts((prev) =>
        getSortedProducts(
          prev.map((p) => (String(p.id) === String(productId) ? { ...p, ...updatedItem } : p))
        )
      );
      return { success: true, data: updatedItem };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId) => {
    try {
      setLoading(true);
      try {
        await productsAPI.delete(productId);
      } catch (e) {
        console.warn('API delete failed, removing locally:', e);
      }
      setProducts((prev) => prev.filter((p) => String(p.id) !== String(productId)));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const getProductById = useCallback(
    (productId) => products.find((p) => String(p.id) === String(productId)),
    [products]
  );

  const getProductsByCategory = useCallback(
    (category) =>
      products.filter(
        (p) => normalizeCategory(p.category).toLowerCase() === normalizeCategory(category).toLowerCase()
      ),
    [products]
  );

  const searchProducts = useCallback(
    (query) => {
      const lowerQuery = (query || '').toLowerCase();
      return products.filter(
        (p) =>
          (p.name || p.title || '').toLowerCase().includes(lowerQuery) ||
          (p.description || p.content || '').toLowerCase().includes(lowerQuery) ||
          (p.category || '').toLowerCase().includes(lowerQuery)
      );
    },
    [products]
  );

  const resetProducts = async () => {
    await fetchProducts();
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        fetchProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById,
        getProductsByCategory,
        searchProducts,
        resetProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within a ProductProvider');
  return context;
};

export default ProductContext;
