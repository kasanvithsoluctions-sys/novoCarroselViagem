document.addEventListener('DOMContentLoaded', () => {
  const thumbItems = document.querySelectorAll('.thumb-item');
  const mainImages = document.querySelectorAll('.list-item img');
  const titles = document.querySelectorAll('.list-item .title');
  const descriptions = document.querySelectorAll('.list-item .description');
  const buttons = document.querySelectorAll('.list-item .buttons');

  const imageSources = [
    './psg.jpg',
    './novayork.jpeg',
    './veneza.jpeg',
    './sevilha.webp',
    './suiçaa.jpg',
    './kazz.jpeg'
  ];

  const titleTexts = [
    'Paris',
    'Nova York',
    'Veneza',
    'Sevilha',
    'Suíça',
    'japão'
  ];

  const descriptionTexts = [
    'Conheça Paris, a cidade luz, famosa pela Torre Eiffel e seu charme romântico!',
    'Explore Nova York, a cidade que nunca dorme, cheia de arranha-céus e vida cultural.',
    'Visite Veneza, com seus canais encantadores e arquitetura histórica incrível.',
    'Descubra Sevilha, com sua tradição flamenca, história árabe e muita cultura.',
    'Aprecie a Suíça, com montanhas, queijos e paisagens de tirar o fôlego.',
    'Seja bem vindo ao Japão'
  ];

  thumbItems.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
      // Atualiza imagem
      mainImages.forEach(img => {
        img.src = imageSources[index];
      });

      // Atualiza textos
      titles.forEach(title => {
        title.textContent = titleTexts[index];
      });

      descriptions.forEach(desc => {
        desc.textContent = descriptionTexts[index];
      });

      // Anima textos (vindo da direita)
      const allTextElements = [...titles, ...descriptions, ...buttons];
      allTextElements.forEach(element => {
        element.animate(
          [
            { transform: 'translateX(40px)', opacity: 0 },
            { transform: 'translateX(0)', opacity: 1 }
          ],
          {
            duration: 600,
            easing: 'ease-out'
          }
        );
      });

      // Anima thumbs (vindo da esquerda)
      thumbItems.forEach(thumb => {
        thumb.animate(
          [
            { transform: 'translateX(-40px)', opacity: 0 },
            { transform: 'translateX(0)', opacity: 1 }
          ],
          {
            duration: 500,
            easing: 'ease-out'
          }
        );
      });
    });
  });
});



















