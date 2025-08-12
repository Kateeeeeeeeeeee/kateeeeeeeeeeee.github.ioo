import Link from "next/link"
import { ArrowLeft, Briefcase, GraduationCap, MapPin, Clock, Users, Award, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <Briefcase className="h-8 w-8 text-black" />
                <span className="ml-2 text-xl font-bold text-black">LUXE</span>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/#about" className="text-gray-600 hover:text-black transition-colors">
                회사소개
              </Link>
              <Link href="/#collections" className="text-gray-600 hover:text-black transition-colors">
                컬렉션
              </Link>
              <Link href="/#values" className="text-gray-600 hover:text-black transition-colors">
                브랜드 가치
              </Link>
              <Link href="/#contact" className="text-gray-600 hover:text-black transition-colors">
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
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Link href="/" className="inline-flex items-center text-gray-600 hover:text-black mb-8 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              메인으로 돌아가기
            </Link>
            <h1 className="text-5xl md:text-6xl font-light mb-6">
              <span className="font-bold">채용정보</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              LUXE와 함께 패션의 미래를 만들어갈 열정적인 인재를 찾습니다
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                서울 강남구
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                정규직
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                경력 3년 이상
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Description */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-12">
                <h2 className="text-3xl font-light mb-6">
                  <span className="font-bold">MD (Merchandiser)</span> 모집
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  LUXE의 브랜드 가치와 비전을 실현할 수 있는 MD를 모집합니다. 
                  패션 트렌드를 선도하고 고객에게 최고의 제품을 제공하기 위해 
                  창의적이고 분석적인 사고를 가진 분들의 지원을 기다립니다.
                </p>
              </div>

              {/* Job Details */}
              <div className="space-y-8">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center text-xl">
                      <Briefcase className="h-5 w-5 mr-2" />
                      주요 업무
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>상품 기획 및 개발 (의류, 액세서리)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>시즌별 컬렉션 기획 및 라인업 구성</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>시장 조사 및 트렌드 분석</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>공급업체 관리 및 품질 관리</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>매출 분석 및 재고 관리</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>브랜드 마케팅 팀과의 협업</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center text-xl">
                      <GraduationCap className="h-5 w-5 mr-2" />
                      자격 요건
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">필수 요건</h4>
                        <ul className="space-y-2 text-gray-700">
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>패션 관련 학과 졸업 또는 동일 업계 경력 3년 이상</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>의류 MD 경험자 (여성복/남성복/액세서리)</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>Excel, PowerPoint 등 오피스 프로그램 활용 능력</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>패션 트렌드에 대한 높은 관심과 이해도</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">우대 사항</h4>
                        <ul className="space-y-2 text-gray-700">
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>해외 브랜드 MD 경험자</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>영어 회화 가능자 (TOEIC 800점 이상)</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>CAD, Illustrator 등 디자인 프로그램 활용 능력</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>해외 출장 가능자</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>지속가능한 패션에 대한 이해와 관심</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center text-xl">
                      <Award className="h-5 w-5 mr-2" />
                      복리후생
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900">근무 환경</h4>
                        <ul className="space-y-2 text-gray-700">
                          <li>• 주 5일 근무 (월-금)</li>
                          <li>• 유연근무제</li>
                          <li>• 재택근무 가능</li>
                          <li>• 최신 장비 지원</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900">복리후생</h4>
                        <ul className="space-y-2 text-gray-700">
                          <li>• 4대보험</li>
                          <li>• 퇴직연금</li>
                          <li>• 연차휴가</li>
                          <li>• 경조사 지원</li>
                          <li>• 건강검진</li>
                          <li>• 교육비 지원</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="border-0 shadow-lg sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl">지원 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">지원 방법</h4>
                    <p className="text-gray-600 text-sm mb-4">
                      이력서와 자기소개서를 첨부하여 이메일로 지원해주세요.
                    </p>
                    <Button className="w-full bg-black hover:bg-gray-800">
                      지원하기
                    </Button>
                  </div>
                  <div className="pt-4 border-t">
                    <h4 className="font-semibold text-gray-900 mb-2">문의사항</h4>
                    <p className="text-gray-600 text-sm">
                      채용 관련 문의사항이 있으시면<br />
                      <strong>hr@luxe.co.kr</strong>로 연락주세요.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl">
                    <Heart className="h-5 w-5 mr-2" />
                    LUXE에서 일하는 이유
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>글로벌 패션 브랜드에서의 경험</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>창의적이고 자유로운 업무 환경</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>지속적인 성장과 학습 기회</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>경쟁력 있는 연봉과 복리후생</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>패션 산업의 미래를 선도하는 기회</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Briefcase className="h-8 w-8" />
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
                  <Link href="/#about" className="hover:text-white transition-colors">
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
                  <Link href="/#contact" className="hover:text-white transition-colors">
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
