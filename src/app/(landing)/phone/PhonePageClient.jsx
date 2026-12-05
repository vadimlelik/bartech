'use client';

import React, { useState, useEffect } from 'react';
import styles from './phonePage.module.css';
import Image from 'next/image';
import LogoIcon from '@/shared/ui/logo/Logo';
import Button from '@/shared/ui/button/Button';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { PIXEL, PIXEL_2 } from '@/shared/config/pixel';
import { loadTikTokPixels } from '@/shared/utils';
import Quiz from '@/features/quiz/ui/Quiz';

const questions = [
  {
    id: 1,
    question: 'Выберите бренд телефона',
    type: 'checkbox',
    options: [
      { value: 'Xiaomi', label: 'Xiaomi' },
      { value: 'Samsung', label: 'Samsung' },
      { value: 'Apple', label: 'Apple' },
      { value: 'Huawei', label: 'Huawei' },
      { value: 'Redmi', label: 'Redmi' },
      { value: 'Phone armor', label: 'Броне телефон' },
    ],
  },
  {
    id: 3,
    question: 'На какой ежемесячный платеж Вы рассчитываете?',
    type: 'radio',
    options: [
      { value: 'от 30 до 50 BYN/мес', label: 'от 30 до 50 BYN/мес' },
      { value: 'от 50 до 100 BYN/мес', label: 'от 50 до 100 BYN/мес' },
      { value: 'от 100 до 200 BYN/мес', label: 'от 100 до 200 BYN/мес' },
      { value: 'от 200 BYN/мес', label: 'от 200 BYN/мес' },
    ],
  },
  {
    id: 4,
    question: 'Введите ваш номер телефона',
    type: 'text',
  },
];

function readUtm() {
  if (typeof window === 'undefined') {
    return {};
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_content: params.get('utm_content') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_term: `${params.get('ad') || ''}${params.get('ttclid') || ''}`,
  };
}

function PhoneQuizModal({ isOpen, onClose }) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    loadTikTokPixels([PIXEL.phone, PIXEL_2.phone]);
  }, []);

  const handleQuizSubmit = async (data) => {
    const utm = readUtm();
    setIsLoading(true);
    try {
      const response = await axios.post('/api/quiz', {
        FIELDS: {
          ...data.FIELDS,
          UTM_SOURCE: utm.utm_source,
          UTM_MEDIUM: utm.utm_medium,
          UTM_CAMPAIGN: utm.utm_campaign,
          UTM_CONTENT: utm.utm_content,
          UTM_TERM: utm.utm_term,
        },
      });

      if (response.data?.success) {
        router.push('https://technobar.by/thank-you?source=phone');
      } else {
        alert('Форма отправлена слишком часто. Попробуйте через минуту.');
      }
    } catch (error) {
      console.error('Error submitting quiz:', error);
      if (error.response?.status === 429) {
        alert('Форма уже отправлена. Попробуйте через минуту.');
      } else {
        alert(
          'Произошла ошибка при отправке формы. Пожалуйста, попробуйте еще раз.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Quiz
      isOpen={isOpen}
      onClose={onClose}
      isLoading={isLoading}
      questions={questions}
      onSubmit={handleQuizSubmit}
      successMessage={
        <div>Ваши данные успешно отправлены! Мы скоро свяжемся с вами</div>
      }
      title="Phone"
    />
  );
}

const Phone = ({ heading }) => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <div className="logo">
            <LogoIcon className={styles.logoIcon} />
          </div>

          <div className={styles.intro}>
            {heading}
            <p className={styles.description}>
              ... 9 из 10 клиентов получают рассрочку без процентов и первого
              платежа после <br />
              разговора с менеджером. Жмите на кнопку, чтобы оформить рассрочку
              и получить <br />
              консультацию специалиста ...
            </p>
            <Button
              onClick={() => setIsQuizOpen(true)}
              label="Купить в рассрочку"
              color="orange"
              size="large"
              className={styles.btnArrow}
            />
          </div>
          <div className={styles.content}>
            <div className={styles.info}>
              <h2 className={styles.infoTitle}>
                ТЕЛЕФОНЫ <span>ОТ 20 BYN</span>
                <br /> В МЕСЯЦ
                <span>
                  {' '}
                  В РАССРОЧКУ <br /> ДО 5 ЛЕТ!
                </span>
              </h2>
              <ul className={styles.infoDescription}>
                <li className={styles.infoDescriptionItem}>
                  В БЕЛОРУССКИХ РУБЛЯХ
                </li>
                <li className={styles.infoDescriptionItem}>
                  БЕЗ СПРАВОК О ДОХОДАХ
                </li>
                <li className={styles.infoDescriptionItem}>БЕЗ ПОРУЧИТЕЛЕЙ</li>
                <li className={styles.infoDescriptionItem}>
                  БЕЗ ПЕРВОГО ВЗНОСА
                </li>
                <li className={styles.infoDescriptionItem}>БЕЗ ПЕРЕПЛАТ</li>
                <li className={styles.infoDescriptionItem}>
                  БЕСПЛАТНАЯ ДОСТАВКА ПО ВСЕЙ БЕЛАРУСИ
                </li>
              </ul>
              <Button
                onClick={() => setIsQuizOpen(true)}
                label="Купить в рассрочку"
                color="orange"
                size="large"
                className={styles.btn}
              />
            </div>
            <div className={styles.image}>
              <Image
                width={500}
                height={800}
                src={'/phone.jpg'}
                alt="tv"
                className={styles.img}
              />
            </div>
          </div>
          <div className={styles.headphonesWrapper}>
            <h5 className={styles.headphonesTitle}>
              Оформите рассрочку в течении 24 часов
              <br />
              <span>И ПОЛУЧИТЕ БЕСПЛАТНО</span> <br />
              беспроводные наушники в подарок
            </h5>
            <Image
              width={360}
              height={205}
              src={'/headphones.jpeg'}
              alt="headphones"
              className={styles.headphonesImg}
            />
            <Button
              onClick={() => setIsQuizOpen(true)}
              label="Купить в рассрочку"
              color="orange"
              size="large"
            />
          </div>
          <div className={styles.reviews}>
            <div className={styles.reviewsItem}>
              <div className={styles.reviewsItemImg}>
                <Image
                  width={100}
                  height={100}
                  src={'/commentLogo-1.jpg'}
                  alt="review1"
                  className={styles.avatar}
                />
              </div>
              <div className="reviewsItemText">
                <p className={styles.reviewsItemTitle}>Андрей, 22</p>
                <p className={styles.reviewsItemDescription}>
                  Давно хотел себе новый мощный телефон, чтобы можно было и в
                  игры поиграть, и фильм посмотреть, и не сидеть постоянно на
                  зарядке. Оставил заявку. Менеджеры быстро связались, ответили
                  на все вопросы и предложили на выбор несколько других
                  вариантов телефонов под мой запрос. Через 10 минут оформили
                  рассрочку и уже на следующий день бесплатно доставили прямо
                  домой. Упаковка безупречная и отдельное спасибо за наушники в
                  подарок. Очень доволен покупкой, сервисом и качественным
                  обслуживанием. Магазин рекомендую
                </p>
              </div>
            </div>
            <div className={styles.reviewsItem}>
              <div className={styles.reviewsItemImg}>
                <Image
                  width={100}
                  height={100}
                  src={'/commentLogo-2.jpg'}
                  alt="review1"
                  className={styles.avatar}
                />
              </div>
              <div className="reviewsItemText">
                <p className={styles.reviewsItemTitle}>Саша, 34</p>
                <p className={styles.reviewsItemDescription}>
                  Покупал в магазине смартфон. Долго не мог определиться с
                  моделью, но консультанты предложили несколько идеальных
                  вариантов под мой запрос и помогли выбрать самый оптимальный
                  вариант для меня. Условия оплаты очень гибкие. Выбрал
                  рассрочку без переплат. Телефон доставили точно в срок,
                  упаковка целая, еще и наушники в подарок привезли. Очень рад
                  покупке и сервисом магазина остался доволен.
                </p>
              </div>
            </div>
            <div className={styles.reviewsItem}>
              <div className={styles.reviewsItemImg}>
                <Image
                  width={100}
                  height={100}
                  src={'/commentLogo-3.jpg'}
                  alt="review1"
                  className={styles.avatar}
                />
              </div>
              <div className="reviewsItemText">
                <p className={styles.reviewsItemTitle}>Света, 41</p>
                <p className={styles.reviewsItemDescription}>
                  Процесс заказа очень простой. Выбрала смартфон. Оставила
                  заявку. А после обсудили условия рассрочки с менеджером и все.
                  Очень важно было, чтобы быстро могли доставить телефон.
                  Понравилось, что у них бесплатная доставка абсолютно в любую
                  точку Беларуси. Телефон был у меня уже на следующий день.
                  Курьер заранее позвонил, предупредил, во сколько приедет. Это
                  огромный плюс. Приятно, когда сервис на высоте. Рекомендую
                  магазин всем!
                </p>
              </div>
            </div>
          </div>
          <Button
            label="Купить в рассрочку"
            color="orange"
            size="large"
            onClick={() => setIsQuizOpen(true)}
          />
        </div>
      </div>
      <PhoneQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
      />
    </div>
  );
};

export default Phone;
