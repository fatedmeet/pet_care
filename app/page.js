"use client";

import { useEffect, useState } from "react";

const carouselLength = 3;
const pageMarkup = String.raw`<header class="site-header" id="top">
    <nav class="nav" aria-label="主导航">
      <a class="brand" href="#top" aria-label="泡泡爪宠物洗护店首页">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="14" r="4"></circle>
            <circle cx="7" cy="8" r="2"></circle>
            <circle cx="12" cy="6" r="2"></circle>
            <circle cx="17" cy="8" r="2"></circle>
            <path d="M15 18c1.5.5 3.2-.2 3.8-1.6"></path>
          </svg>
        </span>
        <span>泡泡爪洗护</span>
      </a>
      <div class="nav-links" id="navLinks">
        <a href="#services">服务</a>
        <a href="#process">流程</a>
        <a href="#pricing">价格</a>
        <a href="#reviews">口碑</a>
        <a href="#booking">预约</a>
      </div>
      <a class="nav-cta" href="#booking">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8 2v4"></path>
          <path d="M16 2v4"></path>
          <rect width="18" height="18" x="3" y="4" rx="2"></rect>
          <path d="M3 10h18"></path>
        </svg>
        立即预约
      </a>
      <button class="menu-toggle" type="button" aria-label="打开菜单" aria-controls="navLinks" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 7h16"></path>
          <path d="M4 12h16"></path>
          <path d="M4 17h16"></path>
        </svg>
      </button>
    </nav>
  </header>

  <main>
    <section class="hero" aria-label="泡泡爪宠物洗护店首屏">
      <div class="hero-carousel" aria-label="店内环境轮播图">
        <img class="hero-image active" src="/assets/store-reception.png" alt="中国高端宠物洗护店接待等候区，前台、展示柜和温暖木质空间">
        <img class="hero-image" src="/assets/store-wash-area.png" alt="中国高端宠物洗护店洗护湿区，专业浴池、玻璃隔断和整洁护理用品">
        <img class="hero-image" src="/assets/store-grooming-room.png" alt="中国高端宠物洗护店美容造型区，美容台、镜面和专业工具收纳">
      </div>
      <div class="hero-inner">
        <div class="hero-copy">
          <span class="eyebrow">一宠一浴巾 · 可视化洗护 · 温和低敏</span>
          <h1>把洗澡变成宠物也安心的护理时间</h1>
          <p>泡泡爪专注猫犬洗护、美容修剪、皮毛养护与幼宠适应。透明流程、分区消毒、护理师全程记录，让每一次到店都干净、舒服、可追踪。</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#booking">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
              预约到店
            </a>
            <a class="btn btn-secondary" href="#pricing">查看套餐</a>
          </div>
        </div>
        <div class="hero-strip" aria-label="门店数据">
          <div class="strip-item">
            <strong>30 分钟</strong>
            <span>基础洗护最快完成</span>
          </div>
          <div class="strip-item">
            <strong>4.9 / 5</strong>
            <span>到店用户平均评分</span>
          </div>
          <div class="strip-item">
            <strong>独立风干</strong>
            <span>减少交叉等待压力</span>
          </div>
        </div>
        <div class="carousel-controls" aria-label="切换店内环境图片">
          <button class="carousel-button" type="button" data-carousel-prev aria-label="上一张店内环境图">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
          <div class="carousel-dots" role="tablist" aria-label="店内区域">
            <button class="carousel-dot active" type="button" data-carousel-dot="0" aria-label="接待等候区"></button>
            <button class="carousel-dot" type="button" data-carousel-dot="1" aria-label="洗护湿区"></button>
            <button class="carousel-dot" type="button" data-carousel-dot="2" aria-label="美容造型区"></button>
          </div>
          <button class="carousel-button" type="button" data-carousel-next aria-label="下一张店内环境图">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>

    <section class="services" id="services">
      <div class="section-inner">
        <div class="section-head">
          <h2>从基础清洁到造型护理，一次配齐</h2>
          <p>按宠物体型、毛量、敏感程度定制洗护，不用把所有项目塞进同一个模板。</p>
        </div>
        <div class="service-grid">
          <article class="service-card">
            <div>
              <span class="icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M10 2v7"></path><path d="M14 2v7"></path><path d="M4 9h16"></path><path d="M6 9l1.6 10.3A2 2 0 0 0 9.6 21h4.8a2 2 0 0 0 2-1.7L18 9"></path>
                </svg>
              </span>
              <h3>精致洗护</h3>
              <p>低敏香波、耳眼清洁、脚底毛与指甲基础护理。</p>
            </div>
            <ul>
              <li>适合日常清洁</li>
              <li>一宠一消毒工具</li>
              <li>吹干后皮毛检查</li>
            </ul>
          </article>
          <article class="service-card">
            <div>
              <span class="icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 7h18"></path><path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"></path><path d="M6 7l1 14h10l1-14"></path><path d="M10 11v6"></path><path d="M14 11v6"></path>
                </svg>
              </span>
              <h3>美容修剪</h3>
              <p>根据品种、脸型和生活习惯设计清爽耐看的造型。</p>
            </div>
            <ul>
              <li>圆脸、泰迪装、短毛装</li>
              <li>局部修剪可单独预约</li>
              <li>修前沟通造型边界</li>
            </ul>
          </article>
          <article class="service-card">
            <div>
              <span class="icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path><path d="m9 12 2 2 4-5"></path>
                </svg>
              </span>
              <h3>皮毛养护</h3>
              <p>针对干枯、打结、换毛期和皮肤敏感进行护理。</p>
            </div>
            <ul>
              <li>开结与死毛处理</li>
              <li>护毛素深层护理</li>
              <li>皮肤状态记录</li>
            </ul>
          </article>
          <article class="service-card">
            <div>
              <span class="icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2a5 5 0 0 0-5 5c0 4 5 7 5 7s5-3 5-7a5 5 0 0 0-5-5"></path><path d="M12 7h.01"></path><path d="M4 18c2 2 5 3 8 3s6-1 8-3"></path>
                </svg>
              </span>
              <h3>幼宠适应</h3>
              <p>为第一次洗澡的幼犬幼猫降低噪音、触碰和吹风压力。</p>
            </div>
            <ul>
              <li>短时段分步引导</li>
              <li>低风量训练</li>
              <li>家长可同步了解过程</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="process" id="process">
      <div class="section-inner process-layout">
        <div class="process-panel">
          <h2>每一步都让你知道宠物正在经历什么</h2>
          <p>我们把洗护拆成可说明、可记录、可复盘的流程。不是快点洗完，而是干净、安全、状态稳定。</p>
          <ul class="check-list">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"></path></svg>
              洗护前检查皮肤、耳朵、指甲和毛结位置
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"></path></svg>
              按宠物耐受度选择风量、温度和休息间隔
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"></path></svg>
              完成后发送护理建议，方便下次接续
            </li>
          </ul>
        </div>
        <div class="timeline">
          <article class="step">
            <span class="step-number">01</span>
            <div>
              <h3>到店评估</h3>
              <p>确认体重、毛量、皮肤敏感点、近期用药与行为习惯。</p>
            </div>
          </article>
          <article class="step">
            <span class="step-number">02</span>
            <div>
              <h3>分区洗护</h3>
              <p>湿洗区、吹干区和美容区分离，工具逐客消毒。</p>
            </div>
          </article>
          <article class="step">
            <span class="step-number">03</span>
            <div>
              <h3>护理修整</h3>
              <p>清理脚底毛、腹底毛、耳周与指甲，造型项目同步完成。</p>
            </div>
          </article>
          <article class="step">
            <span class="step-number">04</span>
            <div>
              <h3>交付反馈</h3>
              <p>说明皮毛状态、打结风险和居家梳毛频率。</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="pricing" id="pricing">
      <div class="section-inner">
        <div class="section-head">
          <h2>清楚的套餐价格，按体型透明计费</h2>
          <p>以下为基础参考价，实际以到店体重、毛量和护理难度确认。</p>
        </div>
        <div class="price-grid">
          <article class="price-card">
            <h3>小型犬 / 猫咪</h3>
            <div class="price-tag"><strong>¥88</strong><span>起</span></div>
            <ul>
              <li>基础洗护与吹干</li>
              <li>耳眼清洁、指甲护理</li>
              <li>适合 8kg 以下宠物</li>
            </ul>
          </article>
          <article class="price-card featured">
            <span class="badge">热门选择</span>
            <h3>中型犬精护</h3>
            <div class="price-tag"><strong>¥138</strong><span>起</span></div>
            <ul>
              <li>低敏香波加护毛素</li>
              <li>脚底毛、腹底毛修整</li>
              <li>适合 8kg 至 20kg 宠物</li>
            </ul>
          </article>
          <article class="price-card">
            <h3>美容造型</h3>
            <div class="price-tag"><strong>¥198</strong><span>起</span></div>
            <ul>
              <li>含全身洗护</li>
              <li>品种造型或清爽短毛装</li>
              <li>修剪前确认效果图方向</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="membership">
      <div class="section-inner">
        <div>
          <span class="eyebrow">会员护理计划</span>
          <h2>常洗的宠物，可以被持续照顾得更细</h2>
          <p>会员不是单纯打折，而是建立宠物护理档案：过敏记录、常用香波、毛结区域、剪毛偏好都会保留。</p>
        </div>
        <ul class="member-list">
          <li><strong>月度洁净卡</strong><span>4 次基础洗护，赠 1 次局部护理</span></li>
          <li><strong>换毛季护理</strong><span>死毛处理、深层护毛、居家梳毛建议</span></li>
          <li><strong>幼宠成长档案</strong><span>记录第一次洗护到稳定适应的过程</span></li>
        </ul>
      </div>
    </section>

    <section class="reviews" id="reviews">
      <div class="section-inner">
        <div class="section-head">
          <h2>真实家长更在意：洗完是否放松</h2>
          <p>我们把漂亮放在结果里，把宠物状态放在过程里。</p>
        </div>
        <div class="review-grid">
          <article class="review-card">
            <div class="stars" aria-label="五星评价">★★★★★</div>
            <p>我家狗以前很怕吹风，这次护理师会停下来安抚，洗完没有一直发抖，毛也蓬松很多。</p>
            <div class="reviewer"><span class="avatar">L</span><span>Lucky 家长</span></div>
          </article>
          <article class="review-card">
            <div class="stars" aria-label="五星评价">★★★★★</div>
            <p>猫咪打结很严重，店里先说明哪些能开、哪些建议剪，整个沟通很舒服。</p>
            <div class="reviewer"><span class="avatar">M</span><span>米粒家长</span></div>
          </article>
          <article class="review-card">
            <div class="stars" aria-label="五星评价">★★★★★</div>
            <p>价格清楚，洗护记录也发给我。下次知道哪些地方要提前梳，省了很多心。</p>
            <div class="reviewer"><span class="avatar">D</span><span>豆包家长</span></div>
          </article>
        </div>
      </div>
    </section>

    <section class="booking" id="booking">
      <div class="section-inner booking-layout">
        <aside class="store-info">
          <h2>预约你的下一次洗护</h2>
          <p>提交后我们会在营业时间内联系你确认到店时段、宠物状态和所需护理项目。</p>
          <ul class="info-list">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span class="info-copy">
                <strong>泡泡爪宠物洗护店</strong>
                <span>上海市静安区阳光路 88 号 1F</span>
              </span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.6 2.6a2 2 0 0 1-.45 2.11L8 9.7a16 16 0 0 0 6.3 6.3l1.27-1.27a2 2 0 0 1 2.11-.45c.83.28 1.7.48 2.6.6A2 2 0 0 1 22 16.92Z"></path></svg>
              <span>021-8888-6620</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
              <span>周一至周日 10:00 - 20:30</span>
            </li>
          </ul>
          <div class="store-map" role="img" aria-label="泡泡爪宠物洗护店位于上海市静安区阳光路 88 号 1F 的地图示意">
            <img src="/assets/store-location-map.png" alt="" aria-hidden="true">
            <div class="pet-shop-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <path d="M13 26.5 32 12l19 14.5V52a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V26.5Z" fill="#fffdf8" stroke="currentColor" stroke-width="3" stroke-linejoin="round"></path>
                <path d="M18 26.5h28l5 9H13l5-9Z" fill="#e97563" stroke="currentColor" stroke-width="3" stroke-linejoin="round"></path>
                <path d="M24 56V43a8 8 0 1 1 16 0v13" fill="#d9ebe6" stroke="currentColor" stroke-width="3"></path>
                <circle cx="25" cy="33" r="3" fill="currentColor"></circle>
                <circle cx="39" cy="33" r="3" fill="currentColor"></circle>
                <path d="M28.5 38.5c2.1 2.1 4.9 2.1 7 0" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path>
                <circle cx="26" cy="15" r="3.2" fill="#fffdf8" stroke="currentColor" stroke-width="2.5"></circle>
                <circle cx="32" cy="11" r="3.2" fill="#fffdf8" stroke="currentColor" stroke-width="2.5"></circle>
                <circle cx="38" cy="15" r="3.2" fill="#fffdf8" stroke="currentColor" stroke-width="2.5"></circle>
              </svg>
            </div>
            <div class="map-pin-card">
              <strong>泡泡爪宠物洗护店</strong>
              <span>上海市静安区阳光路 88 号 1F</span>
            </div>
          </div>
        </aside>
        <form class="booking-form" id="bookingForm">
          <div class="field">
            <label for="name">家长姓名</label>
            <input id="name" name="name" autocomplete="name" required placeholder="例如：陈小姐">
          </div>
          <div class="field">
            <label for="phone">联系电话</label>
            <input id="phone" name="phone" inputmode="tel" autocomplete="tel" required placeholder="用于确认预约">
          </div>
          <div class="field">
            <label for="pet">宠物类型</label>
            <select id="pet" name="pet" required>
              <option value="">请选择</option>
              <option>小型犬</option>
              <option>中型犬</option>
              <option>大型犬</option>
              <option>猫咪</option>
            </select>
          </div>
          <div class="field">
            <label for="service">护理项目</label>
            <select id="service" name="service" required>
              <option value="">请选择</option>
              <option>基础洗护</option>
              <option>精致洗护</option>
              <option>美容修剪</option>
              <option>皮毛养护</option>
              <option>幼宠适应</option>
            </select>
          </div>
          <div class="field">
            <label for="date">期望日期</label>
            <input id="date" name="date" type="date" required>
          </div>
          <div class="field">
            <label for="time">期望时段</label>
            <select id="time" name="time" required>
              <option value="">请选择</option>
              <option>10:00 - 12:00</option>
              <option>12:00 - 14:00</option>
              <option>14:00 - 17:00</option>
              <option>17:00 - 20:00</option>
            </select>
          </div>
          <div class="field full">
            <label for="note">宠物情况</label>
            <textarea id="note" name="note" placeholder="可填写体重、是否怕吹风、是否打结、皮肤敏感等"></textarea>
          </div>
          <div class="form-foot">
            <span class="form-status" id="formStatus" role="status" aria-live="polite"></span>
            <button class="btn btn-primary" type="submit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 2 11 13"></path><path d="m22 2-7 20-4-9-9-4Z"></path>
              </svg>
              提交预约
            </button>
          </div>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <span>© 2026 泡泡爪宠物洗护店</span>
      <span>清洁护理 · 美容造型 · 皮毛养护 · 幼宠适应</span>
    </div>
  </footer>`;

function formatDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(formatDate(new Date()));
  }, []);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(".menu-toggle");

    header?.classList.toggle("open", isMenuOpen);
    menuToggle?.setAttribute("aria-expanded", String(isMenuOpen));
  }, [isMenuOpen]);

  useEffect(() => {
    const carouselImages = document.querySelectorAll(".hero-image");
    const carouselDots = document.querySelectorAll(".carousel-dot");

    carouselImages.forEach((image, imageIndex) => {
      image.classList.toggle("active", imageIndex === currentSlide);
    });
    carouselDots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === currentSlide);
    });
  }, [currentSlide]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % carouselLength);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [currentSlide]);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelectorAll(".nav-links a");
    const prevSlide = document.querySelector("[data-carousel-prev]");
    const nextSlide = document.querySelector("[data-carousel-next]");
    const carouselDots = document.querySelectorAll(".carousel-dot");
    const form = document.querySelector("#bookingForm");
    const dateInput = document.querySelector("#date");
    const statusText = document.querySelector("#formStatus");

    const closeMenu = () => setIsMenuOpen(false);
    const toggleMenu = () => setIsMenuOpen((open) => !open);
    const showPreviousSlide = () => setCurrentSlide((slide) => (slide - 1 + carouselLength) % carouselLength);
    const showNextSlide = () => setCurrentSlide((slide) => (slide + 1) % carouselLength);
    const dotHandlers = Array.from(carouselDots, (dot) => () => {
      setCurrentSlide(Number(dot.dataset.carouselDot));
    });
    const submitBooking = (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = data.get("name") || "家长";
      const service = data.get("service") || "护理";
      statusText.textContent = `${name}，${service}预约已记录，我们会尽快联系确认。`;
      form.reset();
      if (dateInput && today) dateInput.min = today;
    };

    if (dateInput && today) dateInput.min = today;
    header?.classList.toggle("open", false);
    menuToggle?.addEventListener("click", toggleMenu);
    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
    prevSlide?.addEventListener("click", showPreviousSlide);
    nextSlide?.addEventListener("click", showNextSlide);
    carouselDots.forEach((dot, index) => {
      dot.addEventListener("click", dotHandlers[index]);
    });
    form?.addEventListener("submit", submitBooking);

    return () => {
      menuToggle?.removeEventListener("click", toggleMenu);
      navLinks.forEach((link) => link.removeEventListener("click", closeMenu));
      prevSlide?.removeEventListener("click", showPreviousSlide);
      nextSlide?.removeEventListener("click", showNextSlide);
      carouselDots.forEach((dot, index) => {
        dot.removeEventListener("click", dotHandlers[index]);
      });
      form?.removeEventListener("submit", submitBooking);
    };
  }, [today]);

  return <div dangerouslySetInnerHTML={{ __html: pageMarkup }} />;
}
