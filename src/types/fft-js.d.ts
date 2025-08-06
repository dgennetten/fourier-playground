declare module 'fft-js' {
  export function fft(real: number[], imag?: number[]): { real: number[]; imag: number[] };
  export function ifft(real: number[], imag?: number[]): { real: number[]; imag: number[] };
} 