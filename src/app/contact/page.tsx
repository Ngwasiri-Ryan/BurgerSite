import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import ContactForm from '@/components/contact-form';

export default function ContactPage() {
  return (
    <>
      <section className="bg-secondary">
        <div className="container mx-auto px-4 md:px-6 py-12 text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">Get in Touch</h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            We'd love to hear from you! Whether it's feedback, a question, or just to say hi.
          </p>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info and Hours */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-headline font-bold">Contact Information</h2>
                <div className="mt-4 space-y-4 text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>123 Burger Lane, Foodie City, 12345</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-primary" />
                    <a href="mailto:hello@burgerbliss.com" className="hover:text-primary">hello@burgerbliss.com</a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-primary" />
                    <a href="tel:+1234567890" className="hover:text-primary">(123) 456-7890</a>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-headline font-bold">Hours of Operation</h2>
                <div className="mt-4 space-y-2 text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Monday - Thursday</span>
                    <span>11:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Friday - Saturday</span>
                    <span>11:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>12:00 PM - 8:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-headline font-bold mb-4">Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-0 md:py-0 lg:py-0">
          <div className="w-full h-[400px] bg-gray-300">
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.225881881734!2d-122.4217283240217!3d37.78586971161247!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809f6b9c9dd1%3A0xdec1472423933a3c!2sFerry%20Building!5e0!3m2!1sen!2sus!4v1717887303867!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Burger Bliss Location"
             ></iframe>
          </div>
      </section>
    </>
  );
}
