export const randomgen = (n) => {
  const result = [];
  while (result.length < n) {
    const r = Math.floor(Math.random() * 20) + 1; // random number between 1–20
    result.push(r);
  }
  return result;
};
