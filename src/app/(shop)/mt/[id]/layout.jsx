const CARDS = {
  1: {
    title: 'Мотоблок Беларус 09Н-02 Lifan 9 л.с. — в рассрочку в Минске, Технобар',
    description:
      'Купить мотоблок Беларус 09Н-02 Lifan 9 л.с. в рассрочку в Минске. Комплект с плугом и окучником, доставка по Беларуси, без переплат по акциям.',
  },
  2: {
    title: 'Мотоблок Беларус 012 WM Weima 13 л.с. — в рассрочку в Минске, Технобар',
    description:
      'Купить мотоблок Беларус 012 WM Weima 13 л.с. в рассрочку в Минске. Двигатель 13 л.с., гарантия 2 года, доставка по Беларуси.',
  },
  3: {
    title: 'Мотоблок Беларус 012 WM Rato 420 15 л.с. — в рассрочку в Минске, Технобар',
    description:
      'Купить мотоблок Беларус 012 WM Rato 420 15 л.с. в рассрочку в Минске. Двигатель 15 л.с., комплект с плугом, доставка по Беларуси.',
  },
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const card = CARDS[Number(id)];
  if (!card) return {};
  return {
    title: { absolute: card.title },
    description: card.description,
  };
}

export default function MotoblockCardLayout({ children }) {
  return children;
}
