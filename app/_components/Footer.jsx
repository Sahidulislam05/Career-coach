const Footer = () => {
  return (
    <footer className="w-full border-t bg-card text-card-foreground">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* ১. লোগো এবং কন্টাক্ট ইনফো */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            {/* Link-এর বদলে a ট্যাগ ব্যবহার করা হয়েছে */}
            <a
              href="#"
              className="flex items-center space-x-2 font-bold text-lg text-primary hover:text-primary/90 transition-colors"
            >
              <span>আপনার অ্যাপের নাম</span>
            </a>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* ২. সেকশন: প্রোডাক্ট/ফিচার */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              ফিচারসমূহ
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {/* Link-এর বদলে a ট্যাগ ব্যবহার করা হয়েছে */}
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  ডেটা অ্যানালিটিক্স
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  রিয়েল-টাইম
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  স্কেলিং
                </a>
              </li>
            </ul>
          </div>

          {/* ৩. সেকশন: কোম্পানি */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              কোম্পানি
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {/* Link-এর বদলে a ট্যাগ ব্যবহার করা হয়েছে */}
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  আমাদের সম্পর্কে
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  ক্যারিয়ার
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  ব্লগ
                </a>
              </li>
            </ul>
          </div>

          {/* ৪. সেকশন: লিগ্যাল */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              আইনি
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {/* Link-এর বদলে a ট্যাগ ব্যবহার করা হয়েছে */}
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  প্রাইভেসি পলিসি
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  শর্তাবলী
                </a>
              </li>
            </ul>
          </div>

          {/* ৫. সেকশন: সোশ্যাল মিডিয়া (মোবাইলে নিচে চলে যাবে) */}
          <div className="space-y-3 col-span-2 md:col-span-1">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              যোগাযোগ
            </h3>
            <div className="flex space-x-4">
              {/* Link-এর বদলে a ট্যাগ ব্যবহার করা হয়েছে */}
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {/* <TwitterIcon className="w-5 h-5" /> */}
                টুইটার
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {/* <GithubIcon className="w-5 h-5" /> */}
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex justify-center">
          <p className="text-xs text-muted-foreground">
            MERN Stack দ্বারা তৈরি - Next.js এবং Tailwind CSS ব্যবহার করে।
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
