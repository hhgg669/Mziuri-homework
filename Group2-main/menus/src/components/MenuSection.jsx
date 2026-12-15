export default function MenuSection({ section }) {
  return (
    <section>
      {/*დაასრულეთ დაწყებული კოდი ისე რომ არჩეული მენიუს სექციაზე ჩამოწეროს სწორი კერძები*/}
      <h2>სექციის სახელი</h2>
      <ul>
        {section.dishes.map(() => (
          <li>
            <span className="emoji">კერძის ემოჯი</span>
            <div>
              <h3>კერძის სახელი</h3>
              <p>კერძის აღწერა</p>
            </div>
            <span className="price">კერძის ფასი ₾</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
