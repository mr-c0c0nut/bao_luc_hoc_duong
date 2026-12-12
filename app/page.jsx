import { article } from "@/lib/article";

function Header() {
  return (
    <>
      <div className="topline">
        <div className="shell topline-inner">
          <span>ẤN PHẨM ĐIỆN TỬ</span>
          <span>THỨ SÁU, 11/12/2026</span>
        </div>
      </div>
      <header className="masthead shell">
        <a className="brand" href="/" aria-label="Bản Tin Học Đường">
          <span className="brand-mark">BT</span>
          <span className="brand-copy">
            <strong>BẢN TIN</strong>
            <small>HỌC ĐƯỜNG</small>
          </span>
        </a>
        <div className="masthead-note">TRI THỨC · TRÁCH NHIỆM · TỬ TẾ</div>
      </header>
      <nav className="nav">
        <div className="shell nav-inner">
          <a href="#bai-viet">THỜI SỰ</a>
          <a href="#bai-viet">GIÁO DỤC</a>
          <a href="#ho-so">HỒ SƠ CÂU ĐỐ</a>
          <span className="nav-spacer" />
          <span className="nav-label">CHUYÊN ĐỀ</span>
        </div>
      </nav>
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Header />
      <div className="shell page-grid">
        <article className="article" id="bai-viet">
          <div className="breadcrumb">TRANG CHỦ <span>/</span> GIÁO DỤC <span>/</span> GÓC HỌC ĐƯỜNG</div>
          <div className="section-kicker">{article.section}</div>
          <h1>{article.title}</h1>
          <p className="subtitle">{article.subtitle}</p>
          <div className="byline">
            <span className="author-dot">BT</span>
            <strong>{article.author}</strong>
            <span className="byline-separator">|</span>
            <span>{article.date}</span>
            <span className="byline-separator">|</span>
            <span>{article.readingTime}</span>
          </div>
          <p className="lead">{article.intro}</p>
          <figure className="hero-figure">
            <img src={article.images[0].src} alt={article.images[0].alt} />
            <figcaption>{article.images[0].caption}</figcaption>
          </figure>
          {article.sections.map((section, index) => (
            <section className="story-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {index === 2 && (
                <figure className="inline-figure">
                  <img src={article.images[1].src} alt={article.images[1].alt} loading="lazy" />
                  <figcaption>{article.images[1].caption}</figcaption>
                </figure>
              )}
            </section>
          ))}
          <section className="story-section">
            <p>{article.closing}</p>
            <p>{article.conclusion}</p>
          </section>

          <section className="case-file" id="ho-so">
            <div className="case-topline">
              <span className="case-dot" />
              <span>{article.puzzle.label}</span>
              <span className="case-rule" />
              <span className="case-id">HỒ SƠ 001</span>
            </div>
            <h2>{article.puzzle.title}</h2>
            <p className="case-intro">{article.puzzle.intro}</p>
            <pre className="morse">{article.puzzle.morse}</pre>
            <div className="case-footer">TÀI LIỆU HƯ CẤU · LƯU HÀNH TRONG PHẠM VI CÂU ĐỐ</div>
          </section>
          <div className="article-end">
            <span>— HẾT —</span>
          </div>
        </article>

        <aside className="sidebar">
          <div className="sidebar-card">
            <div className="sidebar-heading">ĐỌC NHIỀU</div>
            <div className="side-story">
              <span className="side-number">01</span>
              <div><strong>Xây dựng môi trường học đường an toàn</strong><small>GIÁO DỤC</small></div>
            </div>
            <div className="side-story">
              <span className="side-number">02</span>
              <div><strong>Khi sự im lặng khiến bắt nạt kéo dài</strong><small>GÓC NHÌN</small></div>
            </div>
            <div className="side-story">
              <span className="side-number">03</span>
              <div><strong>Văn hóa ứng xử trên không gian mạng</strong><small>KỸ NĂNG SỐ</small></div>
            </div>
          </div>
          <div className="sidebar-quote">
            <span className="quote-mark">“</span>
            <p>Một ngôi trường tốt là nơi mỗi người đều được tôn trọng và cảm thấy an toàn.</p>
            <small>GÓC HỌC ĐƯỜNG</small>
          </div>
          <div className="sidebar-meta">
            <strong>BẢN TIN HỌC ĐƯỜNG</strong>
            <p>Một trang đọc dài theo phong cách báo điện tử, kết hợp bài viết và hồ sơ câu đố.</p>
          </div>
        </aside>
      </div>
      <footer className="footer">
        <div className="shell footer-inner">
          <div className="footer-brand">BẢN TIN <span>HỌC ĐƯỜNG</span></div>
          <p>Nội dung phục vụ mục đích đọc và giải câu đố hư cấu.</p>
          <span>© 2026 · BẢN TIN HỌC ĐƯỜNG</span>
        </div>
      </footer>
    </main>
  );
}
