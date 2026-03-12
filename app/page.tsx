export default function Home() {
  return (
    <main style={{fontFamily:"sans-serif", padding:"40px", textAlign:"center"}}>
      <h1 style={{fontSize:"48px"}}>The Reggae Shop</h1>
      <p style={{fontSize:"20px"}}>It's a Kulture Ting.</p>

      <p style={{marginTop:"30px"}}>
        An urban reggae store offering a wide variety of quality items.
      </p>

      <h2 style={{marginTop:"40px"}}>Products</h2>

      <ul style={{listStyle:"none", padding:0, fontSize:"18px"}}>
        <li>Clothing</li>
        <li>Jewelry</li>
        <li>Smoking Items</li>
        <li>Books</li>
        <li>Music</li>
        <li>Organic Products</li>
      </ul>

      <p style={{marginTop:"40px"}}>
        Experience reggae culture through fashion, music, and lifestyle.
      </p>
    </main>
  );
}