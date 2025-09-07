export const Resource = {
  list: async (params) => {
    console.log("Resource.list called with:", params);
    return [];
  },
  byCourseId: async (courseId) => {
    console.log("Resource.byCourseId:", courseId);
    return [];
  },
};
