function nav(path) {
  return `
  <header class="navbar">
    <div class="container nav-inner">
      <a class="brand" href="index.html">GARUDAVOUCHER</a>
      <nav class="nav-links">
        <a class="${path==='index'?'active':''}" href="index.html">Home</a>
        <a class="${path==='transaksi'?'active':''}" href="transaksi.html">Transaksi</a>
        <a href="#">Promo</a>
        <a href="#">Cari</a>
        <a class="${path==='profile'?'active':''}" href="profile.html">Profil</a>
        <a class="${path==='mutasi'?'active':''}" href="mutasi.html">Mutasi</a>
        <a class="${path==='pesanan'?'active':''}" href="pesanan.html">Pesanan</a>
        <a href="login.html">Login</a>
      </nav>
    </div>
  </header>`;
}