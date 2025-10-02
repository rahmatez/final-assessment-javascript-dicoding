function fibonacci(n) {
  // Base cases
  if (n === 0) {
    return [0];
  }
  if (n === 1) {
    return [0, 1];
  }

  // Kasus rekursif: dapatkan urutan sebelumnya dan tambahkan angka Fibonacci berikutnya
  const previousSequence = fibonacci(n - 1);
  const nextFibNumber =
    previousSequence[previousSequence.length - 1] +
    previousSequence[previousSequence.length - 2];

  return [...previousSequence, nextFibNumber];
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
