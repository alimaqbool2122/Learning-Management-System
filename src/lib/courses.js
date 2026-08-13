export const SORT_OPTIONS = [
  "Trending",
  "Best Rating",
  "Latest",
  "Price: Low to High",
  "Price: High to Low",
];

export const SEARCH_SUGGESTIONS = [
  "user interface",
  "user experience",
  "web design",
  "interface",
  "app",
];

const parseStudentCount = (s) =>
  parseFloat(s.replace("K", "")) * (s.includes("K") ? 1000 : 1);
const parsePrice = (p) => +p.replace("$", "");

const sorters = {
  "Best Rating": (a, b) => +b.ratings - +a.ratings,
  "Price: Low to High": (a, b) => parsePrice(a.price) - parsePrice(b.price),
  "Price: High to Low": (a, b) => parsePrice(b.price) - parsePrice(a.price),
  Latest: (a, b) => b.id - a.id,
  Trending: (a, b) =>
    parseStudentCount(b.student) - parseStudentCount(a.student),
};

export function filterAndSortCourses(courses, query, sortBy) {
  const q = query.trim().toLowerCase();
  const list = q
    ? courses.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q),
      )
    : courses;
  return [...list].sort(sorters[sortBy] ?? sorters.Trending);
}
