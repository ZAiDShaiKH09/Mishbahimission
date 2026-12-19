import React from "react";
import { useNavigate } from "react-router-dom";
import "./LibraryPdf.css";

export default function Library() {
  const navigate = useNavigate();
  

  /* ================= BOOK DATA ================= */

  const books = [

  // AQAED
  {
    title: "Azharul Aqaed Part-1 (اظہر العقائد حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Aqaed",
    image: "https://drive.google.com/thumbnail?id=1w4Z9dcwSuT-ztAKEh1av4-nHNN6jk32X&sz=w1000",
    file: "https://drive.google.com/file/d/1w4Z9dcwSuT-ztAKEh1av4-nHNN6jk32X/view?usp=drivesdk",
  },
  {
    title: "Azharul Aqaed Part-2 (اظہر العقائد حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Aqaed",
    image: "https://drive.google.com/thumbnail?id=1wMg6ti3AKXebZyFegssl4OifTvDwu9Sj&sz=w1000",
    file: "https://drive.google.com/file/d/1wMg6ti3AKXebZyFegssl4OifTvDwu9Sj/view?usp=drivesdk",
  },
  {
    title: "Azharul Aqaed Part-3 (اظہر العقائد حصہ سوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Aqaed",
    image: "https://drive.google.com/thumbnail?id=1anfSGXJZ9GYb5-QVPR8ZgaZ3V9oNxJLs&sz=w1000",
    file: "https://drive.google.com/file/d/1anfSGXJZ9GYb5-QVPR8ZgaZ3V9oNxJLs/view?usp=drivesdk",
  },

  // AADAB
  {
    title: "Azharul Aadab Part-1 (اظہر الآداب حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Aadab",
    image: "https://drive.google.com/thumbnail?id=1zwJr7iMdd5OETBbMgPbcb_SGlEckmvSD&sz=w1000",
    file: "https://drive.google.com/file/d/1zwJr7iMdd5OETBbMgPbcb_SGlEckmvSD/view?usp=drivesdk",
  },
  {
    title: "Aadab Part-2 (آداب حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Aadab",
    image: "https://drive.google.com/thumbnail?id=1ElWHyrToDeNz6rbeXch__sbxWf0qylNi&sz=w1000",
    file: "https://drive.google.com/file/d/1ElWHyrToDeNz6rbeXch__sbxWf0qylNi/view?usp=drivesdk",
  },
  {
    title: "Azharul Aadab Part-3 (اظہر الآداب حصہ سوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Aadab",
    image: "https://drive.google.com/thumbnail?id=1mCS3dmTFRoZnWiyIMXpyKjQjSyR6UUvz&sz=w1000",
    file: "https://drive.google.com/file/d/1mCS3dmTFRoZnWiyIMXpyKjQjSyR6UUvz/view?usp=drivesdk",
  },
  {
    title: "Azharul Adab (اظہر الادب)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Aadab",
    image: "https://drive.google.com/thumbnail?id=1o2je5xZgwDdZdA2mFf7S0td5F0T_MFIv&sz=w1000",
    file: "https://drive.google.com/file/d/1o2je5xZgwDdZdA2mFf7S0td5F0T_MFIv/view?usp=drivesdk",
  },

  // FIQAH
  {
    title: "Azharul Fiqah Part-1 (اظہر الفقہ حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Fiqah",
    image: "https://drive.google.com/thumbnail?id=1Uz-jbtXt9KiEe8WupehOrYEHZ-VihCnF&sz=w1000",
    file: "https://drive.google.com/file/d/1Uz-jbtXt9KiEe8WupehOrYEHZ-VihCnF/view?usp=drivesdk",
  },
  {
    title: "Azharul Fiqah Part-2 (اظہر الفقہ حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Fiqah",
    image: "https://drive.google.com/thumbnail?id=1K2M3nTpjm7-PZHWsiFU_IzQjUPSogeDH&sz=w1000",
    file: "https://drive.google.com/file/d/1K2M3nTpjm7-PZHWsiFU_IzQjUPSogeDH/view?usp=drivesdk",
  },
  {
    title: "Azharul Fiqah Part-3 (اظہر الفقہ حصہ سوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Fiqah",
    image: "https://drive.google.com/thumbnail?id=1dSq2mnPQqEh7sk4lq1F8ZlrZpCpBNjLy&sz=w1000",
    file: "https://drive.google.com/file/d/1dSq2mnPQqEh7sk4lq1F8ZlrZpCpBNjLy/view?usp=drivesdk",
  },
  {
    title: "Azhar Usool-e-Fiqah (اظہر اصول الفقہ)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Usool-e-Fiqah",
    image: "https://drive.google.com/thumbnail?id=1_Ri6o_lKhsQh6FM96_7YSIehulECjIIU&sz=w1000",
    file: "https://drive.google.com/file/d/1_Ri6o_lKhsQh6FM96_7YSIehulECjIIU/view?usp=drivesdk",
  },

  // SARF
  {
    title: "Azharus Sarf Part-1 (اظہر الصرف حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Sarf",
    image: "https://drive.google.com/thumbnail?id=1fhtMY0T8IlrU60g7QhLLrfybjHDevT-c&sz=w1000",
    file: "https://drive.google.com/file/d/1fhtMY0T8IlrU60g7QhLLrfybjHDevT-c/view?usp=drivesdk",
  },
  {
    title: "Azharus Sarf Part-2 (اظہر الصرف حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Sarf",
    image: "https://drive.google.com/thumbnail?id=1Q7i1IQt3LSjmzAUtU3va-8npEb9QmjNp&sz=w1000",
    file: "https://drive.google.com/file/d/1Q7i1IQt3LSjmzAUtU3va-8npEb9QmjNp/view?usp=drivesdk",
  },
  {
    title: "Azharus Sarf Part-3 (اظہر الصرف حصہ سوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Sarf",
    image: "https://drive.google.com/thumbnail?id=1d5EK85cODUl_D9h6nU5TjNSRfJI09mH-&sz=w1000",
    file: "https://drive.google.com/file/d/1d5EK85cODUl_D9h6nU5TjNSRfJI09mH-/view?usp=drivesdk",
  },

  // NAHW
  {
    title: "Azharul Nahw Part-1 (اظہر النحو حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Nahw",
    image: "https://drive.google.com/thumbnail?id=1zsfOejNVdKtWo7DJGnu_kBBMNBWQwP7p&sz=w1000",
    file: "https://drive.google.com/file/d/1zsfOejNVdKtWo7DJGnu_kBBMNBWQwP7p/view?usp=drivesdk",
  },
  {
    title: "Azharul Nahw Part-2 (اظہر النحو حصہ دوم)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Nahw",
    image: "https://drive.google.com/thumbnail?id=1YjFwFOZxp1u9Db7RdFL9AXJTCyaz3fvB&sz=w1000",
    file: "https://drive.google.com/file/d/1YjFwFOZxp1u9Db7RdFL9AXJTCyaz3fvB/view?usp=drivesdk",
  },

  // OTHER BOOKS
  {
    title: "Azhar English Teacher (اظہر انگلش ٹیچر)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "English",
    image: "https://drive.google.com/thumbnail?id=1n7xGXoKilmZ6sf50N8FU-Vc0tqPLBkAL&sz=w1000",
    file: "https://drive.google.com/file/d/1n7xGXoKilmZ6sf50N8FU-Vc0tqPLBkAL/view?usp=drivesdk",
  },
  {
    title: "Azharut Tarakeeb (اظہر التراکیب)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Grammar",
    image: "https://drive.google.com/thumbnail?id=1MYJXv6TfAWzWEpZZgxEgRviGSHBPfCM0&sz=w1000",
    file: "https://drive.google.com/file/d/1MYJXv6TfAWzWEpZZgxEgRviGSHBPfCM0/view?usp=drivesdk",
  },
  {
    title: "Azharul Faraez (اظہر الفرائض)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Islamic Inheritance",
    image: "https://drive.google.com/thumbnail?id=1mNmWp4gYlIQXskuE3VZWi8CbkQbuKds_&sz=w1000",
    file: "https://drive.google.com/file/d/1mNmWp4gYlIQXskuE3VZWi8CbkQbuKds_/view?usp=drivesdk",
  },
  {
    title: "Azharul Qawaed (اظہر القواعد)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic Grammar",
    image: "https://drive.google.com/thumbnail?id=1zvzxjUlCHFRFeVw3ImIYCkSOfSyhzJtK&sz=w1000",
    file: "https://drive.google.com/file/d/1zvzxjUlCHFRFeVw3ImIYCkSOfSyhzJtK/view?usp=drivesdk",
  },
  {
    title: "Azharul Mantiq Part-1 (اظہر المنطق حصہ اول)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Mantiq",
    image: "https://drive.google.com/thumbnail?id=1gIOY-bHRcAJBhb11CFt7Q99ubpsADSzC&sz=w1000",
    file: "https://drive.google.com/file/d/1gIOY-bHRcAJBhb11CFt7Q99ubpsADSzC/view?usp=drivesdk",
  },
  {
    title: "Azharul Arbia (اظہر العربیہ)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Arabic",
    image: "https://drive.google.com/thumbnail?id=1igW9KgeKr5OuhYNvtCfE4yU4SJsCDQ1U&sz=w1000",
    file: "https://drive.google.com/file/d/1igW9KgeKr5OuhYNvtCfE4yU4SJsCDQ1U/view?usp=drivesdk",
  },
  {
    title: "Misbahut Tawarikh (مصباح التواریخ)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Islamic History",
    image: "https://drive.google.com/thumbnail?id=14XxHXiPGMo9Ymt55uYmiN6p81Hi7L1Yo&sz=w1000",
    file: "https://drive.google.com/file/d/14XxHXiPGMo9Ymt55uYmiN6p81Hi7L1Yo/view?usp=drivesdk",
  },
  {
    title: "Azhrut Tajvid (اظہر التجوید)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Tajweed",
    image: "https://drive.google.com/thumbnail?id=1k40hYpgRf7suATWWiHzuLqRt5x8c4TRm&sz=w1000",
    file: "https://drive.google.com/file/d/1k40hYpgRf7suATWWiHzuLqRt5x8c4TRm/view?usp=drivesdk",
  },
  {
    title: "Azhar Usool-e-Hadith (اظہر اصول الحدیث)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Hadith",
    image: "https://drive.google.com/thumbnail?id=1GYMrhOejhdzAnrBHQQoIwzSM_AWwdQR4&sz=w1000",
    file: "https://drive.google.com/file/d/1GYMrhOejhdzAnrBHQQoIwzSM_AWwdQR4/view?usp=drivesdk",
  },
  {
    title: "Azharut Tafasir (اظہر التفاسیر)",
    author: "Allama Yunus Misbahi Sahab",
    language: "Urdu",
    topics: "Tafsir",
    image: "https://drive.google.com/thumbnail?id=1crfdowP27hgIMwSJ8RhroHDEybzQZm1d&sz=w1000",
    file: "https://drive.google.com/file/d/1crfdowP27hgIMwSJ8RhroHDEybzQZm1d/view?usp=drivesdk",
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