import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide07Market: React.FC = () => {
    return (
        <SectionWrapper id="slide07-market" className="bg-[#FBFBFD]" pageNumber={7}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            MARKET · 시장 규모
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        충분히 크고, 구조적으로 성장하는 시장 — <span className="text-blue-600 underline underline-offset-8 decoration-4">'TAM 800억~1,200억원'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        초고령사회 가속 × 시니어 디지털 전환 × 보험사 시니어 플랫폼 경쟁
                    </p>
                </FadeIn>

                <div className="grid grid-cols-2 gap-8 w-full">
                    {/* Left - Pyramid/Table */}
                    <FadeIn delay={100} className="flex flex-col">
                        <h3 className="text-[22px] font-black text-gray-900 border-b-2 border-sky-400 pb-2 inline-block self-start mb-6">시장 규모 (TAM / SAM / SOM)</h3>
                        
                        <div className="flex flex-col gap-6 h-full pt-4">
                            {/* TAM */}
                            <div className="relative">
                                <GlassCard className="bg-sky-50/40 border border-sky-200 rounded-2xl shadow-sm p-6 ml-4 z-10 relative">
                                    <div className="absolute -left-6 top-1/2 -translate-y-1/2 bg-sky-100 text-sky-600 font-black w-16 h-16 rounded-full flex items-center justify-center border-4 border-white shadow-sm text-[16px]">TAM</div>
                                    <div className="pl-12 flex flex-col justify-center h-full">
                                        <div className="text-[26px] font-black text-sky-700 mb-1">800억 ~ 1,200억원</div>
                                        <div className="text-gray-600 font-bold text-[16px]">국내 시니어 디지털 멘탈케어 시장</div>
                                    </div>
                                </GlassCard>
                            </div>
                            
                            {/* SAM */}
                            <div className="relative ml-8">
                                <GlassCard className="bg-sky-100/60 border border-sky-300 rounded-2xl shadow-sm p-6 ml-4 z-20 relative">
                                    <div className="absolute -left-6 top-1/2 -translate-y-1/2 bg-sky-200 text-sky-700 font-black w-16 h-16 rounded-full flex items-center justify-center border-4 border-white shadow-sm text-[16px]">SAM</div>
                                    <div className="pl-12 flex flex-col justify-center h-full">
                                        <div className="text-[24px] font-black text-sky-800 mb-1">220억 ~ 340억원</div>
                                        <div className="text-gray-700 font-bold text-[16px]">모바일 앱 + 보험사 탑재 + 공공기관 연계</div>
                                    </div>
                                </GlassCard>
                                {/* Arrow pointing down right */}
                                <svg className="absolute -top-4 -left-4 w-12 h-12 text-sky-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" transform="rotate(135 12 12)" />
                                </svg>
                            </div>
                            
                            {/* SOM */}
                            <div className="relative ml-16">
                                <GlassCard className="bg-sky-500 border border-sky-600 rounded-2xl shadow-md p-6 ml-4 z-30 relative text-white">
                                    <div className="absolute -left-6 top-1/2 -translate-y-1/2 bg-white text-sky-600 font-black w-16 h-16 rounded-full flex items-center justify-center border-4 border-sky-400 shadow-sm text-[16px]">SOM</div>
                                    <div className="pl-12 flex flex-col justify-center h-full">
                                        <div className="text-[24px] font-black text-white mb-2 flex items-center gap-2">
                                            약 60억원 <span className="text-[16px] bg-sky-700 px-2 py-0.5 rounded font-medium">(3년차 목표)</span>
                                        </div>
                                        <div className="text-sky-50 font-bold text-[16px] leading-relaxed word-keep">
                                            B2C 유료 3만명 + 보험사 5~7개 + B2G 30개소
                                        </div>
                                    </div>
                                </GlassCard>
                                {/* Arrow pointing down right */}
                                <svg className="absolute -top-4 -left-4 w-12 h-12 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" transform="rotate(135 12 12)" />
                                </svg>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Right - Growth Drivers */}
                    <FadeIn delay={200} className="flex flex-col">
                        <h3 className="text-[22px] font-black text-gray-900 border-b-2 border-gray-400 pb-2 inline-block self-start mb-6">성장 동인 5가지</h3>
                        <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-sm p-4 flex-1 flex flex-col justify-center gap-3">
                            <div className="flex items-center gap-6 bg-gray-50 border border-gray-100 p-4 rounded-xl hover:bg-sky-50 transition-colors">
                                <div className="w-12 h-12 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-[20px] font-black shadow-inner shrink-0">1</div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 text-[16px] mb-1 text-left">초고령사회 본격 진입</h4>
                                </div>
                                <div className="text-right">
                                    <div className="font-black text-sky-600 text-[16px]">65+ 매년 30~40만 증가</div>
                                    <div className="text-gray-500 text-[16px] font-medium">2036년 30.9%</div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-6 bg-gray-50 border border-gray-100 p-4 rounded-xl hover:bg-sky-50 transition-colors">
                                <div className="w-12 h-12 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-[20px] font-black shadow-inner shrink-0">2</div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 text-[16px] mb-1 text-left">MCI(경도인지장애) 인구 폭증</h4>
                                </div>
                                <div className="text-right">
                                    <div className="font-black text-sky-600 text-[16px]">298만 → 400만</div>
                                    <div className="text-gray-500 text-[16px] font-medium">(2033년 예상)</div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-6 bg-gray-50 border border-gray-100 p-4 rounded-xl hover:bg-sky-50 transition-colors">
                                <div className="w-12 h-12 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-[20px] font-black shadow-inner shrink-0">3</div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 text-[16px] mb-1 text-left">국가치매관리비용 급증</h4>
                                </div>
                                <div className="text-right">
                                    <div className="font-black text-sky-600 text-[16px]">20.8조 → 56.9조</div>
                                    <div className="text-gray-500 text-[16px] font-medium">(2040년 예상)</div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-6 bg-gray-50 border border-gray-100 p-4 rounded-xl hover:bg-sky-50 transition-colors">
                                <div className="w-12 h-12 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-[20px] font-black shadow-inner shrink-0">4</div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 text-[16px] mb-1 text-left">시니어 디지털 전환</h4>
                                </div>
                                <div className="text-right">
                                    <div className="font-black text-sky-600 text-[16px]">60대 스마트폰 97%</div>
                                    <div className="text-gray-500 text-[16px] font-medium">70대 73%</div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-6 bg-gray-50 border border-gray-100 p-4 rounded-xl hover:bg-sky-50 transition-colors">
                                <div className="w-12 h-12 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-[20px] font-black shadow-inner shrink-0">5</div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 text-[16px] mb-1 text-left  pl-2">보험사 시니어 플랫폼 경쟁</h4>
                                </div>
                                <div className="text-right">
                                    <div className="font-black text-sky-600 text-[16px]">헬스케어 번들 심화</div>
                                    <div className="text-gray-500 text-[16px] font-medium">초개인화 서비스 수요 증가</div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>

                <div className="mt-4 text-right text-[16px] text-gray-400">
                    <p>출처: Fortune Business Insights / 통계청 / 보건복지부 치매역학조사 2023 / 방송통신위원회 2024</p>
                </div>
            </div>
        </SectionWrapper>
    );
};
