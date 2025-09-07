// Stub so the app runs without your backend. Replace with real API later.
export const Course = {
  filter: async (params) => {
    console.log("Course.filter called with:", params);
    return []; // return [] so UI shows "No Subjects Available" instead of crashing
  },
};
