import React from "react";
import { useNavigate } from "react-router-dom";
import "./LibraryPdf.css";

export default function Library() {
  const navigate = useNavigate();
  

  /* ================= BOOK DATA ================= */


const books = [
  {
    title: "Azharul Aqaed Part-1 (اظہر العقائد حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Musibat & Manfi Aqaeed",
    image: "https://drive.google.com/thumbnail?id=1tkjaYzDzz0wmYwiPZeaV2ysrDKcAkIgT&sz=w1000",
    file: "https://drive.google.com/file/d/1w4Z9dcwSuT-ztAKEh1av4-nHNN6jk32X/view",
  },
  {
    title: "Azharul Aqaed Part-2 (اظہر العقائد حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Musibat & Manfi Aqaeed",
    image: "https://drive.google.com/thumbnail?id=1QvWhwCeP3fJKEN6ewQ5Q6NuhQYxU1n-q&sz=w1000",
    file: "https://drive.google.com/file/d/1wMg6ti3AKXebZyFegssl4OifTvDwu9Sj/view",
  },
  {
    title: "Azharul Aqaed Part-3 (اظہر العقائد حصہ سوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Musibat & Manfi Aqaeed",
    image: "https://drive.google.com/thumbnail?id=1_vWpX4lwHDCgXkNdl0KJD8j-pd7Fi8li&sz=w1000",
    file: "https://drive.google.com/file/d/1anfSGXJZ9GYb5-QVPR8ZgaZ3V9oNxJLs/view",
  },
  {
    title: "Azharul Aadab Part-1 (اظہر الآداب حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Islamic Akhlaq & Aadab & General Knowledge",
    image: "https://drive.google.com/thumbnail?id=1oDXM6yQWSfLQr8Zmuj5CIcLFBge0b5DE&sz=w1000",
    file: "https://drive.google.com/file/d/1zwJr7iMdd5OETBbMgPbcb_SGlEckmvSD/view",
  },
  {
    title: "Azharul Aadab Part-2 (اظہر الآداب حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Islamic Akhlaq & Aadab & General Knowledge",
    image: "https://drive.google.com/thumbnail?id=1BLnRTgtSKrPJDGZkFB73tA3NIowLlS0_&sz=w1000",
    file: "https://drive.google.com/file/d/1ElWHyrToDeNz6rbeXch__sbxWf0qylNi/view",
  },
  {
    title: "Azharul Aadab Part-3 (اظہر الآداب حصہ سوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Islamic Akhlaq & Aadab & General Knowledge",
    image: "https://drive.google.com/thumbnail?id=12SHeUBzicOQJ0ocqqrPyClHmZIUoKRbA&sz=w1000",
    file: "https://drive.google.com/file/d/1mCS3dmTFRoZnWiyIMXpyKjQjSyR6UUvz/view",
  },
  {
    title: "Azharul Adab (اظہر الادب)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Adab",
    image: "https://drive.google.com/thumbnail?id=1sfnvfI7HZatM2AuiDv1cPdo3ji4HAaAM&sz=w1000",
    file: "https://drive.google.com/file/d/1o2je5xZgwDdZdA2mFf7S0td5F0T_MFIv/view",
  },
  {
    title: "Azharul Fiqah Part-1 (اظہر الفقہ حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Masaeel e Maslak e Hanfi",
    image: "https://drive.google.com/thumbnail?id=1Oxp0r8itzdHmj7mR30MAH0E9joAKZUWV&sz=w1000",
    file: "https://drive.google.com/file/d/1Uz-jbtXt9KiEe8WupehOrYEHZ-VihCnF/view",
  },
  {
    title: "Azharul Fiqah Part-2 (اظہر الفقہ حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Masaeel e Maslak e Hanfi",
    image: "https://drive.google.com/thumbnail?id=1JHRtEAiFn910fVWWb3Ba6TofuNTiBRJM&sz=w1000",
    file: "https://drive.google.com/file/d/1K2M3nTpjm7-PZHWsiFU_IzQjUPSogeDH/view",
  },
  {
    title: "Azharul Fiqah Part-3 (اظہر الفقہ حصہ سوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Masaeel e Maslak e Hanfi",
    image: "https://drive.google.com/thumbnail?id=1J4yuu7VZTRh-bcR5YlmURppKYm8-Nn_y&sz=w1000",
    file: "https://drive.google.com/file/d/1dSq2mnPQqEh7sk4lq1F8ZlrZpCpBNjLy/view",
  },
  {
    title: "Azhar Usool-e-Fiqah (اظہر اصول الفقہ)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Rules of Fiqah",
    image: "https://drive.google.com/thumbnail?id=122DbNea21MLtPex5Wn3EnE6W8oLQK3zc&sz=w1000",
    file: "https://drive.google.com/file/d/1_Ri6o_lKhsQh6FM96_7YSIehulECjIIU/view",
  },
  {
    title: "Azharus Sarf Part-1 (اظہر الصرف حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Grammar",
    image: "https://drive.google.com/thumbnail?id=1Jo1xDBD_r93aWqNg1b0lwvrzrAKPggDf&sz=w1000",
    file: "https://drive.google.com/file/d/1fhtMY0T8IlrU60g7QhLLrfybjHDevT-c/view",
  },
  {
    title: "Azharus Sarf Part-2 (اظہر الصرف حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Grammar",
    image: "https://drive.google.com/thumbnail?id=1uI46ntMeu3qvF6B-gG3wIMXVrbnvDdSP&sz=w1000",
    file: "https://drive.google.com/file/d/1Q7i1IQt3LSjmzAUtU3va-8npEb9QmjNp/view",
  },
  {
    title: "Azharus Sarf Part-3 (اظہر الصرف حصہ سوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Grammar",
    image: "https://drive.google.com/thumbnail?id=10AMaiykPYuebzBsmGPzpOh_mYJ7-uGS4&sz=w1000",
    file: "https://drive.google.com/file/d/1d5EK85cODUl_D9h6nU5TjNSRfJI09mH-/view",
  },
  {
    title: "Azharul Nahw Part-1 (اظہر النحو حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Grammar",
    image: "https://drive.google.com/thumbnail?id=1SFCohiOi-iS33gaX-rK_NO75Z_U_S2BP&sz=w1000",
    file: "https://drive.google.com/file/d/1zsfOejNVdKtWo7DJGnu_kBBMNBWQwP7p/view",
  },
  {
    title: "Azharul Nahw Part-2 (اظہر النحو حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Grammar",
    image: "https://drive.google.com/thumbnail?id=1MiXLgHwmtRrRKUHZ7wP-H-XQzvZwaHWs&sz=w1000",
    file: "https://drive.google.com/file/d/1YjFwFOZxp1u9Db7RdFL9AXJTCyaz3fvB/view",
  },
  {
    title: "Azhar English Teacher (اظہر انگلش ٹیچر)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Language (English)",
    image: "https://drive.google.com/thumbnail?id=1Q1LLLWPjrXC8Izfxo-1nvn1G1HhX8-o_&sz=w1000",
    file: "https://drive.google.com/file/d/1n7xGXoKilmZ6sf50N8FU-Vc0tqPLBkAL/view",
  },
  {
    title: "Azharut Tarakeeb (اظہر التراکیب)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Grammar Practice",
    image: "https://drive.google.com/thumbnail?id=13oPj6dC-zsoWY4W04AN307_hxe6hI1c8&sz=w1000",
    file: "https://drive.google.com/file/d/1MYJXv6TfAWzWEpZZgxEgRviGSHBPfCM0/view",
  },
  {
    title: "Azharul Faraez (اظہر الفرائض)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Virasat",
    image: "https://drive.google.com/thumbnail?id=1oy1xaXXAs78fj2eNPcIko0IuSyI0GBt-&sz=w1000",
    file: "https://drive.google.com/file/d/1mNmWp4gYlIQXskuE3VZWi8CbkQbuKds_/view",
  },
  {
    title: "Azharul Qawaed (اظہر القواعد)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Urdu Starting Knowledge",
    image: "https://drive.google.com/thumbnail?id=18zI74bgQhI5Ibib139X4H4QovT45BErH&sz=w1000",
    file: "https://drive.google.com/file/d/1zvzxjUlCHFRFeVw3ImIYCkSOfSyhzJtK/view",
  },
  {
    title: "Azharul Mantiq Part-1 (اظہر المنطق حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Mantiq",
    image: "https://drive.google.com/thumbnail?id=1VtQdGCGDCy-uQcWxFPdlbPSYXPmvODW9&sz=w1000",
    file: "https://drive.google.com/file/d/1gIOY-bHRcAJBhb11CFt7Q99ubpsADSzC/view",
  },
  {
    title: "Azharul Arbia (اظہر العربیہ)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Adab",
    image: "https://drive.google.com/thumbnail?id=1er9780b_JqT0eGZoQwCaL_Bzw2toD0W1&sz=w1000",
    file: "https://drive.google.com/file/d/1igW9KgeKr5OuhYNvtCfE4yU4SJsCDQ1U/view",
  },
  {
    title: "Misbahut Tawarikh (مصباح التواریخ)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "History of Islam",
    image: "https://drive.google.com/thumbnail?id=1AnkYqsNWMYQ8wfQtP3oc08IKiJZZ8Bsj&sz=w1000",
    file: "https://drive.google.com/file/d/14XxHXiPGMo9Ymt55uYmiN6p81Hi7L1Yo/view",
  },
  {
    title: "Azhrut Tajvid (اظہر التجوید)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Tajweed e Quran",
    image: "https://drive.google.com/thumbnail?id=1i7htNB9rYjORDXB_lqEW3hQH0Y3dKSOX&sz=w1000",
    file: "https://drive.google.com/file/d/1k40hYpgRf7suATWWiHzuLqRt5x8c4TRm/view",
  },
  {
    title: "Azhar Usool-e-Hadith (اظہر اصول الحدیث)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Rules of Hadith",
    image: "https://drive.google.com/thumbnail?id=1C5DF9TluN89o_MOr1Iu2fXPY6ddYdJtx&sz=w1000",
    file: "https://drive.google.com/file/d/1GYMrhOejhdzAnrBHQQoIwzSM_AWwdQR4/view",
  },
  {
    title: "Azharut Tafasir (اظہر التفاسیر)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Tafsir",
    image: "https://drive.google.com/uc?export=view&id=1rox51RD2TKk2OeaqKRJVbAIssoGy08xH",
    file: "https://drive.google.com/file/d/1crfdowP27hgIMwSJ8RhroHDEybzQZm1d/view",
  },
  

  {
    title: "Napaki ke Ahkam No.1",
    author: "MUFTI MOHSIN MISBAHI SAHAB",
    language: "Gujarati",
    topics: "Taharat / Islamic Law",
    image:
      "https://drive.google.com/thumbnail?id=1EzJnT8Ov1fJ1wANqmdyeHBtEeEUqf8Wq&sz=w1000",
    file:
      "https://drive.google.com/file/d/1jqfPnFefxixCTFkrHQf62AOMaR4Xrrba/view?usp=drivesdk",
  },

  {
    title: "Napak Kapdo Ko Paak Kaise Kare No. 2",
    author: "MUFTI MOHSIN MISBAHI SAHAB",
    language: "Gujarati",
    topics: "Taharat / Islamic Law",
    image:
      "https://drive.google.com/thumbnail?id=1-m6Gs2nvnLoG572-9PXF2uYLGxHY0vrM&sz=w1000",
    file:
      "https://drive.google.com/file/d/1e7q4wsTUjgVRBOtw6UrYTqGp32HBNDQJ/view?usp=drivesdk",
  },

  {
    title: "Azan Ke Bare Mein Masaail",
    author: "MUFTI MOHSIN MISBAHI SAHAB",
    language: "Gujarati",
    topics: "Azan / Islamic Knowledge",
    image:
      "https://drive.google.com/thumbnail?id=1U4XQ83cM4ggR03nVXckgooQ1sS3cjg3g&sz=w1000",
    file:
      "https://drive.google.com/file/d/1eeE6Dn3h7jjKgpE2CSpNEKoD6jU7DIKg/view?usp=drivesdk",
  },

  {
    title: "Ya-Seen Sharif & Fatiha Ka Tarika",
    author: "MUFTI MOHSIN MISBAHI SAHAB",
    language: "Gujarati",
    topics: "Ya-Seen / Fatiha / Islamic Knowledge",
    image:
      "https://drive.google.com/thumbnail?id=1esrSq88Y4qQJoz4YjSFZDTv-VHzqTiov&sz=w1000",
    file:
      "https://drive.google.com/file/d/11yyYIoh_c4IMJUKt5gEubtccLFy_lpgs/view?usp=drivesdk",
  },

  {
    title: "Darse Hadis 3",
    author: "MUFTI MOHSIN MISBAHI SAHAB",
    language: "Gujarati",
    topics: "Hadith / Islamic Knowledge",
    image:
      "https://drive.google.com/thumbnail?id=1ptDCDXkGREx2Zg6YztOYi9jMTdxYnhMx&sz=w1000",
    file:
      "https://drive.google.com/file/d/1HqJT9BB1v265yvBVYLqNkRg0KqTuoWj3/view?usp=drivesdk",
  },

  {
    title: "Darse Hadis",
    author: "MUFTI MOHSIN MISBAHI SAHAB",
    language: "Gujarati",
    topics: "Hadith / Islamic Knowledge",
    image:
      "https://drive.google.com/thumbnail?id=1101y8Mr7VNX5EEssQ5vS35xLQ6RqlkXS&sz=w1000",
    file:
      "https://drive.google.com/file/d/1RmrlQRw2JmCgnClTcgHh9G9mMBNSkXQR/view?usp=drivesdk",
  },

  {
    title: "Misbahi Darul Ifta",
    author: "MUFTI MOHSIN MISBAHI SAHAB",
    language: "Gujarati",
    topics: "Darul Ifta / Islamic Knowledge",
    image:
      "https://drive.google.com/thumbnail?id=19i1f9XTzoF7aOVXyqeeV0B6DXuehSgMw&sz=w1000",
    file:
      "https://drive.google.com/file/d/14ZNJhDF87hfwWBbxbZJUR-pN9BrAZ3gA/view?usp=drivesdk",
  },
];

  return (
    <div className="library-page">

      <div className="container">

        {/* ================= PAGE HEADER ================= */}

        <div className="library-header">

          <div className="library-subtitle">
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </div>

          <h2 className="library-title">
            📚 Book Collection
          </h2>

          <h3 className="library-arabic-title">
            مَجْمُوعَةُ الكُتُبِ
          </h3>

          <div className="library-divider">
            <i className="bi bi-star-fill"></i>
          </div>

          <p className="library-description">
            Explore a collection of Islamic books and educational
            resources dedicated to spreading knowledge, faith,
            and spiritual guidance.
          </p>


        </div>




        {/* ================= LIBRARY BOOKS ================= */}

        <div className="row g-4 library-books">

          {books.map((book, index) => (

            <div
              className="col-12 col-md-6 col-lg-4"
              key={index}
            >

              {/* ================= BOOK CARD ================= */}

              <div className="library-card">

                {/* ================= BOOK COVER ================= */}

                <div className="library-cover-wrapper">

                  <img
                    src={book.image}
                    className="library-cover"
                    alt={book.title}
                  />

                </div>

                {/* <div className="library-cover-wrapper">
                  <div className="css-book-cover">
                    <div className="css-book-cover-icon">
                      <i className="bi bi-book-half"></i>
                    </div>

                    <div className="css-book-cover-title">
                      {book.title}
                    </div>

                    <div className="css-book-cover-author">
                      {book.author}
                    </div>

                    <div className="css-book-cover-bottom">
                      MISBAHI WELFARE MISSION
                    </div>
                  </div>
                </div> */}

                {/* ================= BOOK INFORMATION ================= */}

                <div className="library-card-body">

                  <h6 className="library-book-title">

                    <i className="bi bi-book-half me-2"></i>

                    {book.title}

                  </h6>


                  {/* ================= BOOK DETAILS ================= */}

                  <ul className="library-details">

                    <li>

                      <i className="bi bi-person-fill"></i>

                      <span>
                        <strong>Author:</strong>{" "}
                        {book.author}
                      </span>

                    </li>


                    <li>

                      <i className="bi bi-translate"></i>

                      <span>
                        <strong>Language:</strong>{" "}
                        {book.language}
                      </span>

                    </li>


                    <li>

                      <i className="bi bi-bookmark-fill"></i>

                      <span>
                        <strong>Topic:</strong>{" "}
                        {book.topics}
                      </span>

                    </li>

                  </ul>


                  {/* ================= ACTION BUTTONS ================= */}

                  <div className="library-actions">

                    {/* READ BUTTON */}

                    <a
                      href={book.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="library-read-btn"
                    >

                      <i className="bi bi-book"></i>

                      Read

                    </a>


                    {/* DOWNLOAD BUTTON */}

                    <a
                      href={book.file}
                      download
                      className="library-download-btn"
                    >

                      <i className="bi bi-download"></i>

                      Download

                    </a>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}