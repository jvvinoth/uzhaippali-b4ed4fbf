import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Sparkles, 
  ChefHat, 
  Shirt, 
  Heart, 
  CheckCircle2, 
  Mail, 
  MapPin,
  Phone,
  Star
} from 'lucide-react';
import { siteContent } from '@/lib/siteContent';

const iconMap = {
  sparkles: Sparkles,
  chef: ChefHat,
  shirt: Shirt,
  heart: Heart,
};

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-6 w-6 text-blue-900" />
            <span className="text-xl font-bold text-blue-900">{siteContent.metadata.title}</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#services" className="text-sm font-medium hover:text-blue-900 transition">Services</a>
            <a href="#about" className="text-sm font-medium hover:text-blue-900 transition">About</a>
            <a href="#process" className="text-sm font-medium hover:text-blue-900 transition">How It Works</a>
            <a href="#testimonials" className="text-sm font-medium hover:text-blue-900 transition">Testimonials</a>
            <a href="#contact" className="text-sm font-medium hover:text-blue-900 transition">Contact</a>
          </div>
          <Button asChild className="bg-blue-900 hover:bg-blue-800">
            <a href="#contact">{siteContent.hero.ctaPrimary}</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-blue-900 hover:bg-blue-800 text-white">
                {siteContent.hero.tagline}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {siteContent.hero.headline}
              </h1>
              <p className="text-lg md:text-xl text-gray-600">
                {siteContent.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-blue-900 hover:bg-blue-800">
                  <a href="#contact">{siteContent.hero.ctaPrimary}</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#services">{siteContent.hero.ctaSecondary}</a>
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={siteContent.hero.image}
                alt="Professional household services"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {siteContent.services.sectionTitle}
            </h2>
            <p className="text-lg text-gray-600">
              {siteContent.services.sectionSubtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteContent.services.items.map((service, index) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap];
              return (
                <Card key={index} className="border-2 hover:border-blue-900 transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-blue-900" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {siteContent.about.sectionTitle}
            </h2>
            <h3 className="text-xl md:text-2xl text-blue-900 font-semibold mb-4">
              {siteContent.about.headline}
            </h3>
            <p className="text-lg text-gray-600">
              {siteContent.about.description}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {siteContent.about.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Features & Image */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src={siteContent.about.image}
                alt="About Uzhaippali"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              {siteContent.about.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-blue-900 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {siteContent.process.sectionTitle}
            </h2>
            <p className="text-lg text-gray-600">
              {siteContent.process.sectionSubtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteContent.process.steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-blue-900 text-white flex items-center justify-center text-2xl font-bold">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
                {index < siteContent.process.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-blue-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {siteContent.testimonials.sectionTitle}
            </h2>
            <p className="text-lg text-gray-600">
              {siteContent.testimonials.sectionSubtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {siteContent.testimonials.items.map((testimonial, index) => (
              <Card key={index} className="border-2">
                <CardHeader>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardDescription className="text-base text-gray-700 italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                      <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {siteContent.cta.headline}
          </h2>
          <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            {siteContent.cta.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-900 hover:bg-gray-100">
              <a href="#contact">{siteContent.cta.buttonText}</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-blue-800">
              <a href="#contact">{siteContent.cta.buttonSecondary}</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {siteContent.contact.sectionTitle}
            </h2>
            <p className="text-lg text-gray-600">
              {siteContent.contact.sectionSubtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="h-6 w-6 text-blue-900 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900">Email</div>
                      <a href={`mailto:${siteContent.contact.email}`} className="text-gray-600 hover:text-blue-900">
                        {siteContent.contact.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-6 w-6 text-blue-900 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900">Location</div>
                      <p className="text-gray-600">{siteContent.contact.location}</p>
                    </div>
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Business Hours</h4>
                <p className="text-gray-600">Monday - Saturday: 8:00 AM - 8:00 PM</p>
                <p className="text-gray-600">Sunday: 9:00 AM - 6:00 PM</p>
              </div>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
                <CardDescription>
                  Fill out the form below and we&apos;ll get back to you shortly
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form 
                  action={`mailto:${siteContent.contact.email}`} 
                  method="POST" 
                  encType="text/plain"
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name">{siteContent.contact.formFields.name}</Label>
                    <Input id="name" name="name" placeholder="Enter your full name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{siteContent.contact.formFields.email}</Label>
                    <Input id="email" name="email" type="email" placeholder="your@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{siteContent.contact.formFields.phone}</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">{siteContent.contact.formFields.service}</Label>
                    <select 
                      id="service" 
                      name="service"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {siteContent.contact.serviceOptions.map((option, index) => (
                        <option key={index} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">{siteContent.contact.formFields.message}</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      placeholder="Please describe your requirements..." 
                      rows={4}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-900 hover:bg-blue-800">
                    {siteContent.contact.formFields.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold text-white">{siteContent.metadata.title}</span>
              </div>
              <p className="text-sm">{siteContent.footer.tagline}</p>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                {siteContent.footer.location}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4" />
                <a href={`mailto:${siteContent.footer.email}`} className="hover:text-blue-400">
                  {siteContent.footer.email}
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2">
                {siteContent.footer.links.services.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-sm hover:text-blue-400 transition">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                {siteContent.footer.links.company.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-sm hover:text-blue-400 transition">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Newsletter</h4>
              <p className="text-sm mb-4">Stay updated with our latest services and offers</p>
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
                <Button className="bg-blue-900 hover:bg-blue-800">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          <Separator className="bg-gray-800 my-8" />
          <div className="text-center text-sm">
            {siteContent.footer.copyright}
          </div>
        </div>
      </footer>
    </main>
  );
}
