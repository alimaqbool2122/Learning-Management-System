import { ArrowRightIcon, CheckIcon } from "../svg/Icons";

const learn = [
  {
    id: 1,
    text: "You will learn how to design beautiful websites using Figma, an interface design tool used by designers at Uber, Airbnb and Microsoft.",
  },
  {
    id: 2,
    text: "You will learn how to take your designs and build them into powerful websites using Webflow, a state of the art site builder used by teams at Dell, NASA and more.",
  },
  {
    id: 3,
    text: "You will learn secret tips of Freelance Web Designers and how they make great money freelancing online.",
  },
  {
    id: 4,
    text: "Learn to use Python professionally, learning both Python 2 and Python 3!",
  },
  {
    id: 5,
    text: "Understand how to use both the Jupyter Notebook and create .py files",
  },
  {
    id: 6,
    text: "Get an understanding of how to create GUIs in the Jupyter Notebook system!",
  },
];

const forWhat = [
  {
    id: 1,
    text: "This course is for those who want to launch a Freelance Web Design career.",
  },
  { id: 2, text: "Praesent eget consequat elit. Duis a pretium purus." },
  {
    id: 3,
    text: "Sed sagittis suscipit condimentum pellentesque vulputate feugiat libero nec accumsan.",
  },
  {
    id: 4,
    text: "Sed nec dapibus orci integer nisl turpis, eleifend sit amet aliquam vel, lacinia quis ex.",
  },
  {
    id: 5,
    text: "Those who are looking to reboot their work life and try a new profession that is fun, rewarding and highly in-demand.",
  },
  {
    id: 6,
    text: "Nunc auctor consequat lorem, in posuere enim hendrerit sed.",
  },
  {
    id: 7,
    text: "Duis ornare enim ullamcorper congue consectetur suspendisse interdum tristique est sed molestie.",
  },
];

const courseReq = [
  {
    id: 1,
    text: "Nunc auctor consequat lorem, in posuere enim hendrerit sed.",
  },
  {
    id: 2,
    text: "Sed sagittis suscipit condimentum pellentesque vulputate feugiat libero nec accumsan.",
  },
  {
    id: 3,
    text: "Duis ornare enim ullamcorper congue consectetur suspendisse interdum tristique est sed molestie.",
  },
  {
    id: 4,
    text: "Those who are looking to reboot their work life and try a new profession that is fun, rewarding and highly in-demand.",
  },
  { id: 5, text: "Praesent eget consequat elit. Duis a pretium purus." },
  {
    id: 6,
    text: "Sed nec dapibus orci integer nisl turpis, eleifend sit amet aliquam vel, lacinia quis ex.",
  },
  {
    id: 7,
    text: "This course is for those who want to launch a Freelance Web Design career.",
  },
];

const Overview = () => {
  return (
    <div className="space-y-10">
      <div className="space-y-5">
        <h2 className="text-xl md:text-2xl font-semibold">Description</h2>
        <div className="space-y-6">
          <p className="text-sm text-gray-700">
            It gives you a huge self-satisfaction when you look at your work and
            say, "I made this!". I love that feeling after I'm done working on
            something. When I lean back in my chair, look at the final result
            with a smile, and have this little "spark joy" moment. It's
            especially satisfying when I know I just made $5,000.
          </p>
          <p className="text-sm text-gray-700">
            I do! And that's why I got into this field. Not for the love of Web
            Design, which I do now. But for the LIFESTYLE! There are many ways
            one can achieve this lifestyle. This is my way. This is how I
            achieved a lifestyle I've been fantasizing about for five years. And
            I'm going to teach you the same. Often people think Web Design is
            complicated. That it needs some creative talent or knack for
            computers. Sure, a lot of people make it very complicated. People
            make the simplest things complicated. Like most subjects taught in
            the universities. But I don't like complicated. I like easy. I like
            life hacks. I like to take the shortest and simplest route to my
            destination. I haven't gone to an art school or have a computer
            science degree. I'm an outsider to this field who hacked himself
            into it, somehow ending up being a sought-after professional. That's
            how I'm going to teach you Web Design. So you're not demotivated on
            your way with needless complexity. So you enjoy the process because
            it's simple and fun. So you can become a Freelance Web Designer in
            no time.
          </p>
          <p className="text-sm text-gray-700">
            For example, this is a Design course but I don't teach you
            Photoshop. Because Photoshop is needlessly complicated for Web
            Design. But people still teach it to web designers. I don't. I teach
            Figma – a simple tool that is taking over the design world. You will
            be designing a complete website within a week while others are still
            learning how to create basic layouts in Photoshop.
          </p>
          <p className="text-sm text-gray-700">
            Second, this is a Development course. But I don't teach you how to
            code. Because for Web Design coding is needlessly complicated and
            takes too long to learn. Instead, I teach Webflow – a tool that is
            taking over the web design world. You will be building complex
            websites within two weeks while others are still learning the basics
            of HTML & CSS. Third, this is a Freelancing course. But I don't just
            teach you how to write great proposals. I give you a winning
            proposal template. When you're done with the course, you will have a
            stunning portfolio website with portfolio pieces already in it. Buy
            this course now and take it whenever the time is right for you.
          </p>
        </div>
      </div>

      <div className="bg-[#E1F7E3]/40 p-5 md:p-8 space-y-5">
        <h2 className="text-lg md:text-xl lg:text-2xl font-semibold">
          What you will learn in this course
        </h2>
        <ul className="grid grid-cols-12 gap-x-6 gap-y-5">
          {learn.map((item) => (
            <li
              key={item.id}
              className="col-span-12 md:col-span-6 flex items-start gap-2"
            >
              <div className="size-6 bg-[#23BD33] grid place-items-center rounded-full text-white shrink-0">
                <CheckIcon />
              </div>
              <p className="text-sm text-gray-700">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-5">
        <h2 className="text-lg md:text-xl lg:text-2xl font-semibold">
          Who this course is for:
        </h2>
        <ul className="space-y-3">
          {forWhat.map((item) => (
            <li
              key={item.id}
              className="flex items-start md:items-center gap-2 text-[#FF6636]"
            >
              <span className="shrink-0">
                <ArrowRightIcon />
              </span>
              <p className="text-sm text-gray-700">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-5">
        <h2 className="text-lg md:text-xl lg:text-2xl font-semibold">
          Course requirements
        </h2>
        <ul className="space-y-3">
          {courseReq.map((item) => (
            <li key={item.id} className="flex items-center gap-2">
              <div className="size-1 bg-gray-900 rounded-full shrink-0" />
              <p className="text-sm text-gray-700">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Overview;
