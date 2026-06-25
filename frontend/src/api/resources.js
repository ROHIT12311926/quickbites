import api from "./axios";

// Restaurants
export const getRestaurantsApi = (params) => api.get("/restaurants", { params });
export const getRestaurantByIdApi = (id) => api.get(`/restaurants/${id}`);
export const getRestaurantMetaApi = () => api.get("/restaurants/meta/filters");
export const getMyRestaurantsApi = () => api.get("/restaurants/owner/mine");
export const createRestaurantApi = (data) => api.post("/restaurants", data);
export const updateRestaurantApi = (id, data) => api.put(`/restaurants/${id}`, data);
export const deleteRestaurantApi = (id) => api.delete(`/restaurants/${id}`);

// Food
export const searchFoodApi = (q) => api.get("/food/search", { params: { q } });
export const getFoodByMoodApi = (mood) => api.get(`/food/mood/${mood}`);
export const addFoodItemApi = (data) => api.post("/food", data);
export const updateFoodItemApi = (id, data) => api.put(`/food/${id}`, data);
export const deleteFoodItemApi = (id) => api.delete(`/food/${id}`);

// Orders
export const placeOrderApi = (data) => api.post("/orders", data);
export const getMyOrdersApi = () => api.get("/orders/mine");
export const getOrderByIdApi = (id) => api.get(`/orders/${id}`);
export const updateOrderStatusApi = (id, status) => api.put(`/orders/${id}/status`, { status });
export const getRestaurantOrdersApi = (restaurantId) => api.get(`/orders/restaurant/${restaurantId}`);

// Reviews
export const addReviewApi = (data) => api.post("/reviews", data);
export const getRestaurantReviewsApi = (restaurantId) => api.get(`/reviews/restaurant/${restaurantId}`);
export const deleteReviewApi = (id) => api.delete(`/reviews/${id}`);

// Admin
export const getAllUsersApi = () => api.get("/admin/users");
export const updateUserRoleApi = (id, role) => api.put(`/admin/users/${id}/role`, { role });
export const toggleBlockUserApi = (id) => api.put(`/admin/users/${id}/block`);
export const deleteUserApi = (id) => api.delete(`/admin/users/${id}`);
export const adminGetRestaurantsApi = () => api.get("/admin/restaurants");
export const toggleApproveRestaurantApi = (id) => api.put(`/admin/restaurants/${id}/approve`);
export const getAnalyticsApi = () => api.get("/admin/analytics");

// AI unique features
export const getAiRecommendationsApi = (params) => api.get("/ai/recommend", { params });
export const getHealthScoreApi = (data) => api.post("/ai/health-score", data);

// Group cart
export const createGroupCartApi = (restaurant) => api.post("/group-cart", { restaurant });
export const joinGroupCartApi = (code) => api.post(`/group-cart/join/${code}`);
export const getGroupCartApi = (code) => api.get(`/group-cart/${code}`);
export const addItemToGroupCartApi = (code, foodItemId, quantity) =>
  api.post(`/group-cart/${code}/items`, { foodItemId, quantity });
export const removeItemFromGroupCartApi = (code, itemId) =>
  api.delete(`/group-cart/${code}/items/${itemId}`);
export const checkoutGroupCartApi = (code, data) => api.post(`/group-cart/${code}/checkout`, data);
