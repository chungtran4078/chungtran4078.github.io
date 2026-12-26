import React from 'react'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import momoQr from '../images/donate-momo.png'
import buyMeACoffeeQr from '../images/donate-buymeacoffee.png'

const BUY_ME_A_COFFEE_URL = 'https://www.buymeacoffee.com/chungtran4078'

const CUP_BODY = 'M30 120 H330 L300 468 Q299 480 287 480 H73 Q61 480 60 468 Z'

const IcedCoffeeCup = () => (
  <svg className="donate-cup-art" viewBox="0 0 360 500" aria-hidden="true">
    <defs>
      <clipPath id="donate-iced-cup">
        <path d={CUP_BODY} />
      </clipPath>
    </defs>
    <path className="donate-straw" d="M196 118 L222 8" />
    <path className="donate-line" fill="#fff" fillOpacity=".75" d="M46 112 Q58 48 128 48 H232 Q302 48 314 112 Z" />
    <g clipPath="url(#donate-iced-cup)">
      <rect y="110" width="360" height="380" fill="#6b3f26" />
      <path fill="#f3dfc1" d="M0 392 Q60 368 120 392 T240 392 T360 392 V500 H0 Z" />
      <g fill="#fff" fillOpacity=".38">
        <rect x="58" y="128" width="50" height="50" rx="9" transform="rotate(-14 83 153)" />
        <rect x="150" y="116" width="50" height="50" rx="9" transform="rotate(10 175 141)" />
        <rect x="252" y="130" width="50" height="50" rx="9" transform="rotate(20 277 155)" />
        <rect x="24" y="222" width="46" height="46" rx="9" transform="rotate(18 47 245)" />
        <rect x="292" y="240" width="46" height="46" rx="9" transform="rotate(-16 315 263)" />
      </g>
    </g>
    <path className="donate-line" fill="none" d={CUP_BODY} />
    <rect className="donate-line" x="20" y="104" width="320" height="22" rx="11" fill="#fff" />
  </svg>
)

const PaperCup = () => (
  <svg className="donate-cup-art" viewBox="0 0 360 500" aria-hidden="true">
    <path className="donate-line" fill="#fff" d="M50 92 L62 58 Q66 48 78 48 H282 Q294 48 298 58 L310 92 Z" />
    <path className="donate-line" fill="#ffdd00" d={CUP_BODY} />
    <rect className="donate-line" x="20" y="90" width="320" height="36" rx="14" fill="#fff" />
  </svg>
)

const DonatePage = () => (
  <Layout>
    <div className="donate-intro">
      <h1>Khều bạn một ly cà phê</h1>
      <p>
        Bài nào trên blog giúp được bạn thì mời mình ly cà phê nhé. Không mời
        cũng không sao, blog vẫn đọc miễn phí.
      </p>
      <p className="donate-intro-en" lang="en">
        If a post here helped you, you can buy me a coffee. Pick the cup that
        works where you are.
      </p>
    </div>

    <div className="donate-options">
      <section className="donate-option">
        <h2>Ở Việt Nam</h2>
        <div className="donate-cup">
          <IcedCoffeeCup />
          <img
            className="donate-qr donate-qr-momo"
            src={momoQr}
            width="388"
            height="468"
            alt="Mã QR MoMo và VietQR của TRAN ANH CHUNG"
          />
        </div>
        <p>
          Quét bằng MoMo hoặc app ngân hàng có VietQR.
          <br />
          Người nhận: <strong>TRAN ANH CHUNG</strong>
        </p>
        <a
          className="donate-button donate-button-momo"
          href={momoQr}
          download="momo-tran-anh-chung.png"
        >
          Lưu mã QR
        </a>
        <p className="donate-hint">
          Đang dùng điện thoại? Lưu mã về máy, rồi chọn ảnh đó trong phần quét
          mã của app.
        </p>
      </section>

      <section className="donate-option" lang="en">
        <h2>Outside Vietnam</h2>
        <div className="donate-cup">
          <PaperCup />
          <img
            className="donate-qr donate-qr-bmc"
            src={buyMeACoffeeQr}
            width="700"
            height="700"
            alt="QR code for buymeacoffee.com/chungtran4078"
          />
        </div>
        <p>
          Scan with your phone camera.
          <br />
          It opens <strong>buymeacoffee.com/chungtran4078</strong>
        </p>
        <a
          className="donate-button donate-button-bmc"
          href={BUY_ME_A_COFFEE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Buy me a coffee
        </a>
        <p className="donate-hint">
          Already on your phone? Use the button, no scanning needed.
        </p>
      </section>
    </div>
  </Layout>
)

export default DonatePage

export const Head = () => (
  <Seo
    title="Khều bạn một ly cà phê"
    description="Mời Chung Tran một ly cà phê qua MoMo, VietQR hoặc Buy Me a Coffee."
    lang="vi"
  />
)
