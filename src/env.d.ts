declare module 'vanta/src/vanta.net.js' {
  const NET: (options: Record<string, unknown>) => { setOptions: (o: Record<string, unknown>) => void; destroy: () => void };
  export default NET;
}
