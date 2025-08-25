const ContactHero = () => {
  return (
    <section className="relative pt-28 pb-16 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5"></div>
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
          <span className="text-slate-800">Let's Create</span>
          <br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-medium">
            Something Extraordinary
          </span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-light">
          Ready to bring your vision to life? We're here to make your event unforgettable.
        </p>
      </div>
    </section>
  );
};

export default ContactHero;