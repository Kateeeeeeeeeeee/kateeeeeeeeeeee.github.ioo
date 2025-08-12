import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, Globe, Heart, Mail, MapPin, Phone, Shirt, Star, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shirt className="h-8 w-8 text-black" />
              <span className="ml-2 text-xl font-bold text-black">LUXE</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#about" className="text-gray-600 hover:text-black transition-colors">
                회사소개
              </Link>
              <Link href="#collections" className="text-gray-600 hover:text-black transition-colors">
                컬렉션
              </Link>
              <Link href="#values" className="text-gray-600 hover:text-black transition-colors">
                브랜드 가치
              </Link>
              <Link href="/careers" className="text-gray-600 hover:text-black transition-colors">
                채용정보
              </Link>
              <Link href="#contact" className="text-gray-600 hover:text-black transition-colors">
                연락처
              </Link>
            </div>
            <Button variant="outline" className="hidden md:inline-flex bg-transparent">
              쇼핑몰 바로가기
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/minimalist-fashion-model.png" alt="Fashion Hero" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide">
            REDEFINING
            <br />
            <span className="font-bold">ELEGANCE</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto">
            혁신적인 디자인과 지속가능한 패션으로 새로운 라이프스타일을 제안합니다
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100">
              브랜드 스토리 보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent"
            >
              최신 컬렉션
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-light mb-6">
                우리의 <span className="font-bold">이야기</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                2010년 설립된 LUXE는 현대적인 감각과 클래식한 우아함을 결합한 프리미엄 패션 브랜드입니다. 우리는 단순히
                옷을 만드는 것이 아니라, 착용하는 사람의 개성과 자신감을 표현할 수 있는 특별한 경험을 제공합니다.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                지속가능한 소재 사용과 윤리적 생산 과정을 통해 패션 산업의 긍정적인 변화를 이끌어가며, 전 세계
                고객들에게 품질과 스타일을 모두 만족시키는 제품을 선보이고 있습니다.
              </p>
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-black mb-2">13+</div>
                  <div className="text-sm text-gray-600">운영 년수</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-black mb-2">50K+</div>
                  <div className="text-sm text-gray-600">만족한 고객</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-black mb-2">25+</div>
                  <div className="text-sm text-gray-600">글로벌 매장</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/modern-fashion-atelier.png"
                alt="Our Story"
                width={500}
                height={600}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section id="collections" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light mb-4">
              시그니처 <span className="font-bold">컬렉션</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              각 시즌마다 선보이는 독창적인 디자인과 완벽한 핏으로 특별한 순간을 더욱 빛나게 합니다
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/elegant-womens-formal-wear.png"
                  alt="Women's Collection"
                  width={300}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-semibold mb-1">Women's Collection</h3>
                  <p className="text-sm opacity-90">우아함의 재정의</p>
                </div>
              </div>
            </Card>
            <Card className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/sophisticated-mens-business-casual.png"
                  alt="Men's Collection"
                  width={300}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-semibold mb-1">Men's Collection</h3>
                  <p className="text-sm opacity-90">모던 클래식</p>
                </div>
              </div>
            </Card>
            <Card className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/luxury-accessories-display.png"
                  alt="Accessories Collection"
                  width={300}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-semibold mb-1">Accessories</h3>
                  <p className="text-sm opacity-90">완성의 터치</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section id="values" className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light mb-4">
              브랜드 <span className="font-bold">가치</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              LUXE가 추구하는 핵심 가치들이 모든 제품과 서비스에 반영됩니다
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">프리미엄 품질</h3>
              <p className="text-gray-300 text-sm">최고급 소재와 정교한 제작 과정으로 완성되는 탁월한 품질</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">지속가능성</h3>
              <p className="text-gray-300 text-sm">환경을 생각하는 친환경 소재와 윤리적 생산 방식</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">혁신적 디자인</h3>
              <p className="text-gray-300 text-sm">트렌드를 선도하는 창의적이고 독창적인 디자인</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">고객 중심</h3>
              <p className="text-gray-300 text-sm">고객의 만족과 경험을 최우선으로 하는 서비스</p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-light mb-6">
                글로벌 <span className="font-bold">네트워크</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                서울에서 시작된 LUXE는 현재 아시아, 유럽, 북미 지역의 주요 도시에서 만나볼 수 있습니다. 각 지역의 문화적
                특성을 반영한 맞춤형 서비스와 일관된 브랜드 경험을 제공합니다.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Globe className="h-5 w-5 text-black mr-3" />
                  <span className="text-gray-700">25개 도시, 50개 매장 운영</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-black mr-3" />
                  <span className="text-gray-700">아시아, 유럽, 북미 진출</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-black mr-3" />
                  <span className="text-gray-700">전 세계 500명의 직원</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/luxury-fashion-store.png"
                alt="Global Network"
                width={600}
                height={500}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light mb-4">
              함께 <span className="font-bold">소통해요</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              LUXE에 대한 궁금한 점이나 협업 제안이 있으시면 언제든 연락주세요
            </p>
            <div className="flex justify-center">
              <Link href="/careers">
                <Button size="lg" className="bg-black text-white hover:bg-gray-800">
                  채용정보 보기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center p-8 border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">전화 문의</h3>
                <p className="text-gray-600 mb-4">
                  고객센터 운영시간
                  <br />
                  평일 09:00 - 18:00
                </p>
                <p className="font-semibold">02-1234-5678</p>
              </CardContent>
            </Card>
            <Card className="text-center p-8 border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">이메일</h3>
                <p className="text-gray-600 mb-4">
                  비즈니스 문의 및<br />
                  협업 제안
                </p>
                <p className="font-semibold">contact@luxe.co.kr</p>
              </CardContent>
            </Card>
            <Card className="text-center p-8 border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">본사 위치</h3>
                <p className="text-gray-600 mb-4">
                  서울특별시 강남구
                  <br />
                  테헤란로 123
                </p>
                <p className="font-semibold">LUXE Tower 15F</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Shirt className="h-8 w-8" />
                <span className="ml-2 text-xl font-bold">LUXE</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                혁신적인 디자인과 지속가능한 패션으로 새로운 라이프스타일을 제안하는 프리미엄 브랜드입니다.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">회사 정보</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    회사 소개
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-white transition-colors">
                    채용 정보
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    투자자 정보
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    지속가능성
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">고객 서비스</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    고객센터
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    배송 정보
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    반품/교환
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    사이즈 가이드
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">소셜 미디어</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Facebook
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    YouTube
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Pinterest
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 LUXE. All rights reserved. | 개인정보처리방침 | 이용약관</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
