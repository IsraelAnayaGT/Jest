function suma(a, b) {
  return a + b;
}

test("La funcion debe devolver la suma correcta", () => {
  expect(suma(2, 3)).toBe(5);
});
