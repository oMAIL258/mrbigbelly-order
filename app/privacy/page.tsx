'use client';
import { Header } from '@/components/Header';
import { useLang } from '@/lib/i18n';

/**
 * The privacy notice members are pointed to from the sign-up form. It says
 * what the shop keeps about a member and why, as the PDPA (s.23) asks of
 * anyone collecting personal data. Written short and in plain words; the
 * Thai text is the one the shop stands behind, the English follows it.
 */
type Section = { h: string; p?: string; items?: [string, string][] };

const TH: { title: string; effective: string; lead: string; sections: Section[] } = {
  title: 'ประกาศความเป็นส่วนตัวสำหรับสมาชิก Mr. Big Belly',
  effective: 'มีผลตั้งแต่ 30 ธันวาคม 2569',
  lead: 'ประกาศนี้บอกว่าร้านเก็บข้อมูลอะไรของสมาชิกสะสมแต้ม ใช้ทำอะไร และคุณมีสิทธิ์อะไร',
  sections: [
    { h: 'ใครเก็บข้อมูล', p: 'เจ้าของร้าน Mr. Big Belly: Juice & More ติดต่อทาง LINE @mr.bigbellys' },
    {
      h: 'เก็บอะไร และใช้ทำอะไร',
      items: [
        ['เบอร์โทร และข้อมูลจากบัญชี LINE ของคุณ (ชื่อ รูปโปรไฟล์ และรหัสผู้ใช้ LINE)', 'ใช้เปิดบัญชีสมาชิก ยืนยันตัวตนตอนใช้แต้ม และติดต่อคุณเรื่องแต้มหรือคำสั่งซื้อ'],
        ['ประวัติการซื้อ ยอดใช้จ่าย สาขา และแต้มที่สะสมหรือแลก', 'ใช้คำนวณและแลกแต้ม ป้องกันการใช้แต้มผิดเงื่อนไข และวิเคราะห์ยอดขายเพื่อพัฒนาร้าน'],
      ],
      p: 'ร้านใช้ข้อมูลสมาชิกเพื่อให้บริการตามที่คุณสมัคร และเพื่อประโยชน์อันชอบธรรมของร้าน เช่น ป้องกันการทุจริตและวิเคราะห์ยอดขาย',
    },
    { h: 'ถ้าไม่ให้ข้อมูล', p: 'เบอร์โทรและบัญชี LINE จำเป็นต่อการเป็นสมาชิก ถ้าไม่ให้จะสมัครสมาชิกไม่ได้ แต่ยังซื้อสินค้าได้ตามปกติ' },
    { h: 'ใครเห็นข้อมูล', p: 'เจ้าของร้าน พนักงานที่ดูแลแต้ม ผู้ให้บริการระบบที่ร้านใช้ (เช่น LINE ผู้ให้บริการเว็บและฐานข้อมูล และระบบขายหน้าร้าน) และหน่วยงานรัฐเมื่อกฎหมายกำหนด ข้อมูลบางส่วนอาจเก็บบนเซิร์ฟเวอร์ของผู้ให้บริการในต่างประเทศ ร้านไม่ขายข้อมูลของคุณ' },
    { h: 'เก็บนานเท่าไร', p: 'ตลอดที่เป็นสมาชิก และลบภายใน 1 ปีหลังเลิกเป็นสมาชิก หรือเมื่อไม่ได้ใช้บัญชีนาน 2 ปี ยกเว้นข้อมูลการขายที่ต้องเก็บตามกฎหมายบัญชีและภาษี' },
    { h: 'สิทธิ์ของคุณ', p: 'ขอดู ขอสำเนา ขอแก้ ขอลบ ขอระงับ คัดค้าน ขอรับข้อมูลเป็นไฟล์ ถอนความยินยอม และร้องเรียนสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคลได้ โดยแจ้งเป็นลายลักษณ์อักษรถึงเจ้าของร้าน (ข้อความ LINE ก็ได้) ร้านปฏิเสธได้เมื่อกฎหมายอนุญาต' },
    { h: 'การแก้ไขประกาศ', p: 'ร้านอาจปรับประกาศนี้ และจะแจ้งใน LINE @mr.bigbellys ก่อนใช้ฉบับใหม่' },
  ],
};

const EN: typeof TH = {
  title: 'Privacy notice for Mr. Big Belly members',
  effective: 'Effective from 30 December 2026',
  lead: 'This notice explains what the shop keeps about points members, what it is used for, and your rights. The Thai version is the official one.',
  sections: [
    { h: 'Who keeps your data', p: 'The owner of Mr. Big Belly: Juice & More. Contact us on LINE @mr.bigbellys.' },
    {
      h: 'What we keep and why',
      items: [
        ['Your phone number and details from your LINE account (name, profile picture and LINE user ID)', 'to open your membership, confirm it is you when you use points, and contact you about points or orders.'],
        ['Your purchases, spending, branch, and points earned or redeemed', 'to work out and redeem points, prevent misuse of points, and study sales to improve the shop.'],
      ],
      p: 'We use member data to provide the membership you signed up for, and for the shop’s legitimate interests, such as preventing fraud and studying sales.',
    },
    { h: 'If you don’t give this data', p: 'A phone number and a LINE account are needed to be a member. Without them you can’t join, but you can still buy from us as usual.' },
    { h: 'Who sees it', p: 'The shop owner, staff who handle points, the service providers the shop uses (such as LINE, web and database hosting, and the till system), and government bodies where the law requires. Some data may be stored on providers’ servers outside Thailand. The shop does not sell your data.' },
    { h: 'How long we keep it', p: 'While you are a member. It is deleted within 1 year after you leave, or after 2 years without using your account, except sales records the shop must keep under accounting and tax law.' },
    { h: 'Your rights', p: 'You can ask to see, copy, correct, delete or restrict your data, object, receive it as a file, withdraw consent, and complain to the Personal Data Protection Committee. Send your request in writing to the shop owner (a LINE message is fine). The shop may refuse where the law allows.' },
    { h: 'Changes', p: 'The shop may update this notice and will announce it on LINE @mr.bigbellys before a new version applies.' },
  ],
};

export default function PrivacyPage() {
  const { lang, t } = useLang();
  const c = lang === 'en' ? EN : TH;
  return (
    <>
      <Header title={t.privacyTitle} back="/join" />
      <section className="px-4 pt-4 pb-10">
        <article className="card p-4">
          <h1 className="serif text-lg leading-snug">{c.title}</h1>
          <p className="text-ink-3 text-xs mt-1">{c.effective}</p>
          <p className="text-ink-2 text-sm leading-relaxed mt-3">{c.lead}</p>
          {c.sections.map((s) => (
            <div key={s.h} className="mt-4">
              <h2 className="serif text-base">{s.h}</h2>
              {s.items && (
                <ul className="mt-1.5 space-y-1.5 text-ink-2 text-sm leading-relaxed">
                  {s.items.map(([what, why]) => (
                    <li key={what} className="flex gap-2">
                      <span className="text-ink-3">·</span>
                      <span><span className="font-medium text-ink">{what}:</span> {why}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.p && <p className="text-ink-2 text-sm leading-relaxed mt-1.5">{s.p}</p>}
            </div>
          ))}
        </article>
      </section>
    </>
  );
}
