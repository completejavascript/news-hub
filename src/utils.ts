// Đường dẫn NewsAPI (kèm query) được mã hoá thành một đoạn duy nhất cho route /api/[url].
export const getUrl = (url: string) => encodeURIComponent(url);
