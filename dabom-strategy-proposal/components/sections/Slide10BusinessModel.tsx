import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide10BusinessModel: React.FC = () => {
    return (
        <SectionWrapper id="slide10-business-model" className="bg-[#F8F9FA]" pageNumber={10}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            BUSINESS MODEL · 수익 구조
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        B2C + B2B2C + B2G, <span className="text-blue-600 underline underline-offset-8 decoration-4">'다중 지불 주체'로 전환율 극대화</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        본인 + 가족 + 보험사 + 정부 — 단일 앱 대비 지불 경로 4배
                    </p>
                </FadeIn>

                <div className="flex flex-col gap-6 w-full">
                    {/* Top: Channels */}
                    <FadeIn delay={100}>
                        <GlassCard className="bg-white border text-center border-emerald-100 rounded-[2rem] shadow-sm overflow-hidden p-0 relative">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-gray-50 rounded-bl-full -mr-16 -mt-16 opacity-50 z-0 pointer-events-none"></div>
                            
                            <div className="grid grid-cols-[1fr_1.5fr_1.5fr_1fr] bg-gray-50/50 border-b border-emerald-100 p-4 text-[16px] font-black text-blue-600 relative z-10">
                                <div>채널</div>
                                <div className="text-left pl-6">모델</div>
                                <div className="text-left">가격 체계</div>
                                <div className="text-left">지불 주체</div>
                            </div>
                            
                            <div className="grid grid-cols-[1fr_1.5fr_1.5fr_1fr] border-b border-gray-100 p-5 items-center relative z-10">
                                <div className="text-[20px] font-black text-gray-900 border-r-2 border-emerald-100 pr-4 w-min mx-auto">B2C</div>
                                <div className="text-left pl-6 text-[16px] font-bold text-gray-800">Freemium + 월 구독</div>
                                <div className="text-left text-[16px] text-gray-600 font-medium">월 9,900~19,900원</div>
                                <div className="text-left text-[16px] font-bold text-blue-600 bg-gray-50 px-3 py-1.5 rounded-lg inline-flex items-center gap-2 w-max border border-emerald-100">
                                    <i className="fa-solid fa-user-group"></i> 본인 + 가족
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-[1fr_1.5fr_1.5fr_1fr] border-b border-gray-100 p-5 items-center bg-gray-50/30 relative z-10">
                                <div className="text-[20px] font-black text-gray-900 border-r-2 border-emerald-100 pr-4 w-min mx-auto">B2B2C</div>
                                <div className="text-left pl-6 text-[16px] font-bold text-gray-800">보험사 앱 모듈 탑재 (화이트라벨)</div>
                                <div className="text-left text-[16px] text-gray-600 font-medium">연 2~5억 / 보험사</div>
                                <div className="text-left text-[16px] font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg inline-flex items-center gap-2 w-max border border-blue-100">
                                    <i className="fa-solid fa-building-shield"></i> 보험사
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-[1fr_1.5fr_1.5fr_1fr] p-5 items-center relative z-10">
                                <div className="text-[20px] font-black text-gray-900 border-r-2 border-emerald-100 pr-4 w-min mx-auto">B2G</div>
                                <div className="text-left pl-6 text-[16px] font-bold text-gray-800">구청·보건소·치매안심센터 연계</div>
                                <div className="text-left text-[16px] text-gray-600 font-medium">사업비 / 바우처 단가 적용</div>
                                <div className="text-left text-[16px] font-bold text-blue-600 bg-gray-50 px-3 py-1.5 rounded-lg inline-flex items-center gap-2 w-max border border-orange-100">
                                    <i className="fa-solid fa-landmark-dome"></i> 정부
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    <div className="grid grid-cols-5 gap-6 mt-2">
                        {/* Middle: Examples (Span 3) */}
                        <FadeIn delay={200} className="col-span-3 h-full">
                            <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-sm p-4 flex flex-col h-full">
                                <h3 className="text-[16px] font-black text-gray-900 mb-4 flex items-center gap-2">
                                    <i className="fa-solid fa-people-arrows text-blue-600"></i> 대리결제 / 가족 연동 성공 선례
                                </h3>
                                
                                <div className="flex flex-col gap-3 flex-1 justify-center">
                                    <div className="flex border border-gray-100 rounded-xl overflow-hidden bg-gray-50 hover:bg-white hover:shadow-sm transition-all h-full">
                                        <div className="bg-gray-50 text-blue-600 w-[140px] p-4 flex flex-col justify-center border-r border-gray-100 text-center shrink-0">
                                            <div className="font-black text-[16px]">엄마를부탁해</div>
                                            <div className="text-[16px] font-bold text-blue-600 mt-1">자녀→부모 돌봄</div>
                                        </div>
                                        <div className="p-4 flex items-center flex-1">
                                            <p className="text-[16px] text-gray-600 leading-relaxed word-keep">
                                                자녀가 부모님을 위해 병원동행·가사지원 등 돌봄 서비스 예약 및 결제. <strong>가족 대리결제 모델의 대표 사례.</strong>
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex border border-gray-100 rounded-xl overflow-hidden bg-gray-50 hover:bg-white hover:shadow-sm transition-all h-full">
                                        <div className="bg-blue-50 text-blue-700 w-[140px] p-4 flex flex-col justify-center border-r border-gray-100 text-center shrink-0">
                                            <div className="font-black text-[16px]">나의건강기록</div>
                                            <div className="text-[16px] font-bold text-blue-500 mt-1">가족 건강 공유</div>
                                        </div>
                                        <div className="p-4 flex items-center flex-1">
                                            <p className="text-[16px] text-gray-600 leading-relaxed word-keep">
                                                부모님 건강검진 결과를 자녀가 확인. 정부 공공 앱에서도 <strong>가족 연동 기능</strong>을 핵심으로 제공.
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex border border-gray-100 rounded-xl overflow-hidden bg-gray-50 hover:bg-white hover:shadow-sm transition-all h-full">
                                        <div className="bg-gray-50 text-blue-600 w-[140px] p-4 flex flex-col justify-center border-r border-gray-100 text-center shrink-0">
                                            <div className="font-black text-[16px]">KB골든라이프</div>
                                            <div className="text-[16px] font-bold text-blue-600 mt-1">시니어 건강관리</div>
                                        </div>
                                        <div className="p-4 flex items-center flex-1">
                                            <p className="text-[16px] text-gray-600 leading-relaxed word-keep">
                                                AI 두뇌검사, 치매·요양돌봄 콘텐츠 제공. <strong>보험 계약 기반의 서비스 번들(B2B2C) 모델 대표 사례.</strong>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </GlassCard>
                        </FadeIn>

                        {/* Right: Cost Structure (Span 2) */}
                        <FadeIn delay={300} className="col-span-2 h-full">
                            <GlassCard className="bg-gradient-to-br from-gray-900 to-gray-800 text-white border-0 rounded-[2rem] shadow-lg p-4 flex flex-col h-full relative overflow-hidden">
                                <div className="absolute -right-8 -bottom-8 opacity-10 text-[120px] text-white pointer-events-none">
                                    <i className="fa-solid fa-chart-line"></i>
                                </div>
                                <h3 className="text-[20px] font-black text-white mb-6 flex items-center gap-3 relative z-10">
                                    <i className="fa-solid fa-wallet text-emerald-400"></i> 비용 구조 & 원가 경쟁력
                                </h3>
                                
                                <div className="flex-1 flex flex-col gap-6 relative z-10">
                                    <div className="bg-gray-800/80 p-5 rounded-2xl border border-gray-700 h-full flex flex-col justify-center">
                                        <div className="text-gray-400 font-bold mb-2 text-[16px]">비용 구조</div>
                                        <div className="flex items-center gap-3 text-[16px] font-black text-gray-100">
                                            AI 모델 운영 <span className="text-blue-600">+</span> 서버 <span className="text-blue-600">+</span> 인건비
                                        </div>
                                    </div>
                                    
                                    <div className="bg-emerald-900/40 p-5 rounded-2xl border border-blue-200/30 h-full flex flex-col justify-center relative">
                                        <div className="absolute top-0 right-4 -translate-y-1/2 bg-blue-600 text-white font-bold text-[16px] px-3 py-1 rounded-full shadow-md">
                                            원가 우위 달성
                                        </div>
                                        <div className="text-emerald-300 font-bold mb-2 text-[16px]">다봄의 전략</div>
                                        <p className="text-[16px] text-gray-200 leading-relaxed font-medium word-keep">
                                            <span className="text-white font-bold underline decoration-emerald-500 decoration-2">자체 LLM 서버 보유</span>로 외부 API 의존도를 낮춰 토큰 비용을 대폭 절감했습니다.
                                        </p>
                                        <div className="flex items-center gap-2 mt-3 text-[16px] font-bold text-red-300 bg-red-900/30 p-2 rounded">
                                            <i className="fa-solid fa-triangle-exclamation"></i> <span>경쟁사: 스케일 시 AI API 비용 급증</span>
                                        </div>
                                    </div>
                                </div>
                            </GlassCard>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};
