<template>
  <div class="bank-card-landing">
    <!-- ===== Hero Section ===== -->
    <div class="hero-section">
      <div class="hero-content">
        <h1>The Britest bank card in your wallet</h1>
        <p>
          Our Card is the best option if you are looking for high-quality and reliable banking services. 
          We provide reliable services for you.
        </p>
        <div class="cta-buttons">
          <button class="btn btn-primary">Book a card</button>
          <button class="btn btn-secondary">Read More</button>
        </div>
      </div>

      <div class="card-mockup">
        <div class="bank-card">
          <div class="card-header">BRITEST BANK</div>
          <div class="chip"></div>
          <div class="card-numbers">1234 5678 9874 5432</div>
          <div class="card-details">
            <span class="small-text">1234</span>
            <span class="expiry-date">12/99</span>
          </div>
          <div class="cardholder">CARDHOLDER</div>
        </div>
      </div>
    </div>

    <!-- ===== Feature Dots ===== -->
    <div class="feature-dots">
      <span class="dot active"></span>
      <span class="dot"></span>
      <span class="dot"></span>
    </div>

    <!-- ===== Stats Section ===== -->
    <div class="stats-section">
      <div class="stat-card">
        <div class="stat-icon">
          <i class="fas fa-id-card"></i>
        </div>
        <div class="stat-value">More than <br/> <strong>32,167</strong></div>
        <div class="stat-label">Issued Cards</div>
        <p>High-quality, trusted service. Join thousands of satisfied Britest Bank clients.</p>
      </div>

      <div class="stat-card">
        <div class="stat-icon">
          <i class="fas fa-money-bill-wave"></i>
        </div>
        <div class="stat-value">Up to <br/> <strong>25%</strong></div>
        <div class="stat-label">Cashback</div>
        <p>Enjoy the most rewarding cashback offers on your daily transactions.</p>
      </div>

      <div class="stat-card">
        <div class="stat-icon"> 
          <i class="fas fa-piggy-bank"></i>
        </div>
        <div class="stat-value">Up to <br/> <strong>40%</strong></div>
        <div class="stat-label">Fixed Deposit</div>
        <p>Save more and earn more with our top-tier fixed deposit accounts.</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BankCardLanding',
};
</script>

<style>
/* ================== COLOR SYSTEM ================== */
:root {
  --global-bg: #fde8e8;         /* soft pinkish background */
  --primary-brand: #e63946;     /* bright red for buttons and headers */
  --accent-orange: #ff6b6b;     /* coral accent for highlights */
  --hero-light: #fff1f1;        /* light pink gradient top */
  --hero-dark: #f9bdbd;         /* soft red gradient bottom */
  --text-dark: #2b2b2b;
  --text-medium: #555;
  --text-light: #ffffff;
  --card-dark-bg: #4b0f0f;      /* card gradient start */
  --card-light-glow: #7a1a1a;   /* card gradient end */
}

/* ================== GLOBAL LAYOUT ================== */
.bank-card-landing {
  font-family: 'Inter', sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  color: var(--text-dark);
  background-color: var(--global-bg);
  padding-bottom: 50px;
}

/* =============== HERO SECTION =============== */
.hero-section {
  background: linear-gradient(135deg, var(--hero-light), var(--hero-dark));
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 80px 50px 180px;
  position: relative;
}

.hero-content {
  flex: 1;
  max-width: 50%;
  padding-right: 50px;
}

.hero-content h1 {
  font-size: 3.2em;
  font-weight: 900;
  line-height: 1.1;
  color: var(--primary-brand);
}

.hero-content p {
  font-size: 1.15em;
  line-height: 1.6;
  color: var(--text-medium);
  margin-bottom: 40px;
}

/* =============== CTA BUTTONS =============== */
.cta-buttons .btn {
  padding: 14px 30px;
  border-radius: 8px;
  font-size: 1.05em;
  font-weight: 700;
  text-transform: uppercase;
  margin-right: 20px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: var(--primary-brand);
  color: var(--text-light);
  box-shadow: 0 4px 10px rgba(230, 57, 70, 0.4);
}

.btn-primary:hover {
  background-color: #b32a34;
  box-shadow: 0 8px 20px rgba(230, 57, 70, 0.6);
}

.btn-secondary {
  background-color: var(--accent-orange);
  color: var(--text-light);
  box-shadow: 0 4px 10px rgba(255, 107, 107, 0.4);
}

.btn-secondary:hover {
  background-color: #e04d4d;
}

/* =============== CARD MOCKUP =============== */
.card-mockup {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.bank-card {
  width: 380px;
  height: 240px;
  background: linear-gradient(135deg, var(--card-dark-bg), var(--card-light-glow));
  border-radius: 18px;
  padding: 30px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: var(--text-light);
  font-family: 'Roboto Mono', monospace;
  transform: rotate(3deg);
}

.card-header {
  font-size: 1.3em;
  font-weight: bold;
  text-align: right;
  color: var(--accent-orange);
}

.chip {
  width: 45px;
  height: 32px;
  background: linear-gradient(135deg, #ffd700, #ff8c00);
  border-radius: 5px;
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.3);
}

.card-numbers {
  font-size: 1.6em;
  letter-spacing: 3px;
}

.card-details {
  display: flex;
  justify-content: space-between;
  font-size: 0.9em;
}

.expiry-date {
  color: var(--accent-orange);
}

.cardholder {
  font-size: 1em;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* =============== FEATURE DOTS =============== */
.feature-dots {
  text-align: center;
  margin-top: -160px;
  margin-bottom: 60px;
}

.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: rgba(0, 0, 0, 0.25);
  border-radius: 50%;
  margin: 0 6px;
  transition: background-color 0.3s;
}

.dot.active {
  background-color: var(--primary-brand);
  transform: scale(1.2);
}

/* =============== STATS SECTION =============== */
.stats-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  padding: 0 50px 80px;
  margin-top: -120px;
}

.stat-card {
  background: var(--text-light);
  padding: 40px 30px;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  text-align: center;
  border-top: 5px solid var(--accent-orange);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.25);
}

.stat-icon {
  margin-bottom: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background-color: rgba(230, 57, 70, 0.1);
  border-radius: 50%;
}

.stat-icon i {
  color: var(--primary-brand);
  font-size: 28px;
}

.stat-value {
  font-size: 1.2em;
  color: var(--text-medium);
}

.stat-value strong {
  font-size: 2.5em;
  color: var(--primary-brand);
  font-weight: 800;
}

.stat-label {
  font-size: 1.1em;
  font-weight: 600;
  color: var(--accent-orange);
  margin: 10px 0;
  text-transform: uppercase;
}

.stat-card p {
  font-size: 0.9em;
  color: #777;
  line-height: 1.5;
}
</style>
