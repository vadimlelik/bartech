import ProductCard from '@/entities/product/ui/product-card/ProductCard.module';
import styles from './page.module.css';

const pageTitle = 'Купить мотоблок в рассрочку в Минске — Технобар';
const pageDescription =
  'Мотоблоки Беларус в рассрочку в Минске и по Беларуси. В комплекте плуг и окучник, доставка, без переплат по акциям.';

export const metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
};

const products = [
  {
    id: 1,
    title: 'Мотоблок Беларус 09Н-02 Lifan 9 л.с.',
    price: 6200,
    monthlyPayment: 150,
    description: `КОМПЛЕКТАЦИЯ: Плуг П-5, Окучник ОД-5, Сцепка СУ-5, Борона Б-5.

Мотоблок предназначен для пахоты, боронования, культивации, междурядной обработки, кошения трав и транспортировки грузов.

Преимущества:
1. Повышенный КПД
2. Автоматическое отключение двигателя при низком уровне масла
3. Большой вес (176 кг) для тяжелых почв
4. Регулируемая колея, утяжелители колес
5. Компактность и удобное хранение
6. Пневматические колеса 6Lх12,00

Характеристики:
- Масса: 176±10 кг
- Габариты: 1780×846×1070 мм
- Колея: 450, 600, 700 мм
- Скорость: 2.6–11.4 км/ч (вперед), 3–5.35 км/ч (назад)
- Топливо: бензин А-92, бак 6 л`,
    details: '',
    image: '/images/mt/img_9_1.png',
  },
  {
    id: 2,
    title: 'Мотоблок Беларус 012 WM Weima 13 л.с.',
    price: 6400,
    monthlyPayment: 155,
    description: `КОМПЛЕКТАЦИЯ: Плуг П-5, Окучник ОД-5, Сцепка СУ-5, Борона Б-5.

Преимущества:
- Современные технологии
- Гарантия 2 года
- Мощный двигатель Weima GX390 (13 л.с.)
- Регулируемая колея (450–700 мм)
- Дорожный просвет 295 мм
- Несколько передач (4 вперед/2 назад)

Характеристики:
- Габариты: 1780×846×1070 мм
- Вес: 176 кг
- Мощность: 13 л.с.
- Объем бака: 6,1 л
- ВОМ: есть
- Колеса: 6Lх12
- Грузоподъемность: 650 кг`,
    details: '',
    image: '/images/mt/img_13_1.jpg',
  },
  {
    id: 3,
    title: 'Мотоблок Беларус 012 WM Rato 420 15 л.с.',
    price: 6600,
    monthlyPayment: 160,
    description: `КОМПЛЕКТАЦИЯ: Плуг П-5, Окучник ОД-5, Сцепка СУ-5, Борона Б-5. В подарок: утяжелители, сцепка, горловина.

Преимущества:
- Универсальность: культивация, вспашка, уборка урожая
- Реверсивная рулевая штанга
- Вал отбора мощности 1200 об/мин
- Дифференциал с блокировкой
- Регулируемая колея (450–700 мм)
- Масса: 176 кг
- Сцепление: многодисковое
- Тормоза: на прицепе

Двигатель: RATO R420 (15 л.с.), воздушное охлаждение, датчик уровня масла`,
    details: '',
    image: '/images/mt/img_13_1.jpg',
  },
];

export default function ProductsPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Список мотоблоков</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <section className={styles.paymentOptions}>
        <div className={styles.paymentHeader}>
          <span className={styles.paymentIcon} aria-hidden="true" />
          <h2 className={styles.paymentTitle}>Доступные варианты оплаты</h2>
        </div>
        <div className={styles.paymentTags}>
          <span className={styles.paymentTag}>в рассрочку</span>
          <span className={styles.paymentTag}>в кредит</span>
          <span className={styles.paymentTag}>в лизинг</span>
        </div>
      </section>
    </main>
  );
}
