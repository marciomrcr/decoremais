"use client";

import {
  Clock,
  Gift,
  Heart,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";

import { personalizados } from "@/data/content.json";

export const Personalizados = () => {
  const handleWhatsAppClick = (productName: string) => {
    const message = `Gostaria de saber mais sobre as Decor&Mais: ${productName} 🎂✨`;
    const whatsappUrl = `https://wa.me/5591985619907?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="py-10 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 text-8xl">🧁</div>
        <div className="absolute top-60 right-20 text-6xl">🍰</div>
        <div className="absolute bottom-40 left-1/4 text-7xl">🍪</div>
        <div className="absolute top-1/3 right-1/3 text-5xl">🎂</div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center mb-4">
            <Sparkles className="w-8 h-8 text-yellow-500 ml-2" />
            <h2 className="text-4xl sm:text-5xl font-bold lg:text-6xl bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Personalizados
            </h2>
            <Sparkles className="w-8 h-8 text-yellow-500 mr-2" />
          </div>

          {/* Trust indicators */}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {personalizados.map((product) => (
            <div key={product.id} className="group relative">
              {/* Product Card */}
              <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 transform hover:scale-105 hover:-translate-y-2">
                {/* Badge */}
                <div
                  className={`absolute top-4 left-4 z-10 ${product.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg`}
                >
                  {product.badge}
                </div>

                {/* Discount Badge */}
                <div className="absolute top-4 right-4 z-10 bg-green-500 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold shadow-lg">
                  <div className="text-center">
                    <div className="text-xs">-{product.discount}%</div>
                    <div className="text-xs">OFF</div>
                  </div>
                </div>

                {/* Product Image Area */}
                <div className="relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Floating hearts animation */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Heart className="absolute top-4 left-8 w-4 h-4 text-pink-400 animate-bounce delay-100" />
                    <Heart className="absolute bottom-8 right-12 w-3 h-3 text-red-400 animate-bounce delay-300" />
                    <Heart className="absolute top-12 right-6 w-5 h-5 text-pink-300 animate-bounce delay-500" />
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-800 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {product.subtitle}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="grid grid-cols-2 gap-2">
                      {product.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center text-sm text-gray-700"
                        >
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-lg text-gray-500 line-through">
                          De R${" "}
                          {product.originalPrice.toFixed(2).replace(".", ",")}
                        </div>
                        <div className="text-3xl font-black text-green-600 flex items-center">
                          R$ {product.price.toFixed(2).replace(".", ",")}
                          <span className="text-sm font-normal ml-2 bg-green-100 text-green-800 px-2 py-1 rounded">
                            À vista
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Urgency & Social Proof */}
                  <div className="mb-6 space-y-2">
                    <div className="flex items-center text-red-600 text-sm font-bold">
                      <Clock className="w-4 h-4 mr-2" />
                      {product.urgency}
                    </div>
                    <div className="flex items-center text-blue-600 text-sm">
                      <Users className="w-4 h-4 mr-2" />
                      {product.social}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleWhatsAppClick(product.name)}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-2xl text-lg shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    <div className="relative flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 mr-3" />
                      <span>Quero Este!</span>
                    </div>
                  </button>

                  {/* Payment options */}
                  <div className="text-center text-sm text-gray-500 mt-3">
                    💳 PIX, Cartão ou Dinheiro • 📱 Entrega em 24h
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="bg-gradient-to-r from-pink-500 to-orange-500 rounded-3xl p-8 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <Gift className="w-16 h-16 mx-auto mb-4 animate-bounce" />
            <h3 className="text-3xl font-bold mb-4">
              🎁 Oferta Especial de Hoje!
            </h3>
            <p className="text-xl mb-6 max-w-2xl mx-auto">
              Compre qualquer produto e{" "}
              <span className="font-black bg-white/20 px-3 py-1 rounded">
                GANHE 20% OFF
              </span>{" "}
              no próximo pedido!
            </p>
            <div className="flex justify-center items-center space-x-4 text-lg">
              <Clock className="w-6 h-6" />
              <span className="font-bold">Válido apenas hoje!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
