import { db } from '../Config/firebase';
import { ref, set, get, push, update, remove, onValue, query, orderByChild, equalTo } from 'firebase/database';

// Get all data from a path
export const getData = async (path) => {
  try {
    const snapshot = await get(ref(db, path));
    const data = snapshot.val();
    
    // Convert object to array with ids
    if (data && typeof data === 'object') {
      return Object.keys(data).map(key => ({
        ...data[key],
        id: key
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
};

// Get single item by id
export const getDataById = async (path, id) => {
  try {
    const snapshot = await get(ref(db, `${path}/${id}`));
    const data = snapshot.val();
    return data ? { ...data, id } : null;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

// Add new data (auto generates id)
export const addData = async (path, data) => {
  try {
    const newRef = push(ref(db, path));
    await set(newRef, { ...data });
    return { ...data, id: newRef.key };
  } catch (error) {
    console.error("Error adding data:", error);
    throw error;
  }
};

// Update existing data
export const updateData = async (path, id, data) => {
  try {
    await update(ref(db, `${path}/${id}`), data);
    return { ...data, id };
  } catch (error) {
    console.error("Error updating data:", error);
    throw error;
  }
};

// Delete data
export const deleteData = async (path, id) => {
  try {
    await remove(ref(db, `${path}/${id}`));
    return id;
  } catch (error) {
    console.error("Error deleting data:", error);
    throw error;
  }
};

// Real-time listener
export const listenData = (path, callback) => {
  const starCountRef = ref(db, path);
  return onValue(starCountRef, (snapshot) => {
    const data = snapshot.val();
    if (data && typeof data === 'object') {
      const array = Object.keys(data).map(key => ({
        ...data[key],
        id: key
      }));
      callback(array);
    } else {
      callback([]);
    }
  });
};

// Query data
export const queryData = async (path, field, value) => {
  try {
    const q = query(ref(db, path), orderByChild(field), equalTo(value));
    const snapshot = await get(q);
    const data = snapshot.val();
    if (data && typeof data === 'object') {
      return Object.keys(data).map(key => ({
        ...data[key],
        id: key
      }));
    }
    return [];
  } catch (error) {
    console.error("Error querying data:", error);
    return [];
  }
};