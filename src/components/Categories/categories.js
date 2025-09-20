export default function createCategories(list, active, onChange) {
  const aside = document.createElement('aside');
  aside.className = 'categories';

  const ul = document.createElement('ul');
  list.forEach(name => {
    const li = document.createElement('li');
    li.textContent = name;
    if (name === active) li.classList.add('active');
    li.addEventListener('click', () => {
      aside.querySelectorAll('li').forEach(n => n.classList.remove('active'));
      li.classList.add('active');
      onChange && onChange(name);
    });
    ul.appendChild(li);
  });

  aside.appendChild(ul);
  return aside;
}
