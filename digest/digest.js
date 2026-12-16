const buttons = document.querySelectorAll('.filter-btn');

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    const tag = button.dataset.filter;

    buttons.forEach(function (b) {
      b.classList.toggle('active', b === button);
    });

    document.querySelectorAll('.section').forEach(function (section) {
      let shown = 0;
      section.querySelectorAll('.digest-list li').forEach(function (item) {
        const match = tag === 'all' || item.dataset.tag === tag;
        item.hidden = !match;
        if (match) shown += 1;
      });
      section.hidden = shown === 0;
    });
  });
});
const buttons = document.querySelectorAll('.filter-btn');

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    const tag = button.dataset.filter;

    buttons.forEach(function (b) {
      b.classList.toggle('active', b === button);
    });

    document.querySelectorAll('.section').forEach(function (section) {
      let shown = 0;
      section.querySelectorAll('.digest-list li').forEach(function (item) {
        const match = tag === 'all' || item.dataset.tag === tag;
        item.hidden = !match;
        if (match) shown += 1;
      });
      section.hidden = shown === 0;
    });
  });
});
