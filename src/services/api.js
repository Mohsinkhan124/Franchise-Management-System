import * as firebaseDB from './firebaseDB';

// Products API
export const getProducts = () => firebaseDB.getData('products');
export const addProduct = (product) => firebaseDB.addData('products', product);
export const updateProduct = (id, product) => firebaseDB.updateData('products', id, product);
export const deleteProduct = (id) => firebaseDB.deleteData('products', id);

// Branches API
export const getBranches = () => firebaseDB.getData('branches');
export const getBranchById = (id) => firebaseDB.getDataById('branches', id);
export const addBranch = (branch) => firebaseDB.addData('branches', branch);
export const updateBranch = (id, branch) => firebaseDB.updateData('branches', id, branch);
export const deleteBranch = (id) => firebaseDB.deleteData('branches', id);

// Offers API
export const getOffers = () => firebaseDB.getData('offers');
export const addOffer = (offer) => firebaseDB.addData('offers', offer);
export const updateOffer = (id, offer) => firebaseDB.updateData('offers', id, offer);
export const deleteOffer = (id) => firebaseDB.deleteData('offers', id);

// Orders API
export const getOrders = () => firebaseDB.getData('orders');
export const addOrder = (order) => firebaseDB.addData('orders', order);
export const updateOrder = (id, order) => firebaseDB.updateData('orders', id, order);
export const deleteOrder = (id) => firebaseDB.deleteData('orders', id);

// Real-time listeners
export const listenProducts = (callback) => firebaseDB.listenData('products', callback);
export const listenBranches = (callback) => firebaseDB.listenData('branches', callback);
export const listenOffers = (callback) => firebaseDB.listenData('offers', callback);