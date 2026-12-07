/**
 * Latar foto Patung Badak Purwakarta + transisi masuk ringan.
 * Hanya opacity dan translate kecil yang dianimasikan agar perpindahan
 * halaman terasa halus tanpa membebani perangkat.
 */
export default function PageTransition({ scene = 'home', children }) {
  return (
    <>
      <div className="page-bg" data-scene={scene} aria-hidden="true" />
      <div className="pt-content">{children}</div>
    </>
  )
}
