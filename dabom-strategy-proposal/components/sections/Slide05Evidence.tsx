import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide05Evidence: React.FC = () => {
    return (
        <SectionWrapper id="slide05-evidence" className="bg-[#FBFBFD]" pageNumber={5}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            EVIDENCE · RCT 임상 검증
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        세계 표준 설계로 검증 완료, <span className="text-blue-600 underline underline-offset-8 decoration-4">'사업화 리스크 최소'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        65세+ 시니어 N=30 RCT — 5개 현장 기관 필드 테스트 (TRL 7~8)
                    </p>
                </FadeIn>

                {/* Top 3 Result Cards */}
                <FadeIn delay={100} className="w-full mb-5">
                    <div className="grid grid-cols-3 gap-6">
                        <GlassCard className="bg-white border-t-8 border-t-blue-500 text-center border border-gray-200 rounded-[2rem] shadow-md p-6 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 opacity-50 z-0"></div>
                            <div className="relative z-10">
                                <h3 className="text-gray-500 font-bold text-[20px] uppercase tracking-wider mb-2">우울 증상</h3>
                                <div className="text-blue-600 font-black text-[64px] leading-tight mb-2 drop-shadow-sm">40%<span className="text-[40px]">↓</span></div>
                                <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-[16px] font-bold inline-block border border-blue-100">
                                    p &lt; .05 통제집단 대비 유의
                                </div>
                            </div>
                        </GlassCard>

                        <GlassCard className="bg-white border-t-8 border-t-purple-500 text-center border border-gray-200 rounded-[2rem] shadow-md p-6 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -mr-4 -mt-4 opacity-50 z-0"></div>
                            <div className="relative z-10">
                                <h3 className="text-gray-500 font-bold text-[20px] uppercase tracking-wider mb-2">불안 증상</h3>
                                <div className="text-blue-600 font-black text-[64px] leading-tight mb-2 drop-shadow-sm">34%<span className="text-[40px]">↓</span></div>
                                <div className="bg-gray-50 text-blue-600 px-4 py-2 rounded-xl text-[16px] font-bold inline-block border border-purple-100">
                                    CES-D 기반 측정
                                </div>
                            </div>
                        </GlassCard>

                        <GlassCard className="bg-white border-t-8 border-t-orange-500 text-center border border-gray-200 rounded-[2rem] shadow-md p-6 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -mr-4 -mt-4 opacity-50 z-0"></div>
                            <div className="relative z-10">
                                <h3 className="text-gray-500 font-bold text-[20px] uppercase tracking-wider mb-2">인지 기능</h3>
                                <div className="text-blue-600 font-black text-[64px] leading-tight mb-2 drop-shadow-sm">16%<span className="text-[40px]">↑</span></div>
                                <div className="bg-gray-50 text-blue-600 px-4 py-2 rounded-xl text-[16px] font-bold inline-block border border-orange-100">
                                    자서전적 · 언어 기억 향상
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                </FadeIn>

                {/* Bottom - Design and Partners */}
                <div className="grid grid-cols-2 gap-8 w-full mt-4">
                    {/* Trial Design */}
                    <FadeIn delay={200}>
                        <GlassCard className="bg-[#F8F9FA] border-none rounded-[2rem] p-6 h-full">
                            <h4 className="text-[20px] font-black text-gray-900 mb-6 flex items-center gap-3">
                                <i className="fa-solid fa-list-check text-blue-500"></i> 임상 설계 주요 특징
                            </h4>
                            <div className="flex flex-col gap-6">
                                <div className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="bg-blue-100 text-blue-600 w-10 h-10 flex items-center justify-center rounded-lg mr-4 font-black">
                                        <i className="fa-solid fa-vial"></i>
                                    </div>
                                    <div>
                                        <p className="text-gray-900 font-bold text-[16px]">RCT (Randomized Controlled Trial)</p>
                                        <p className="text-gray-500 text-[16px] mt-1">연구 신뢰도를 담보하는 국제 표준 설계</p>
                                    </div>
                                </div>
                                <div className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="bg-gray-50 text-blue-600 w-10 h-10 flex items-center justify-center rounded-lg mr-4 font-black">
                                        <i className="fa-solid fa-person-cane"></i>
                                    </div>
                                    <div>
                                        <p className="text-gray-900 font-bold text-[16px]">65세 이상 시니어 2주 자유 사용</p>
                                        <p className="text-gray-500 text-[16px] mt-1">타인의 개입이나 도움 없는 실사용 데이터 확보</p>
                                    </div>
                                </div>
                                <div className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="bg-gray-50 text-blue-600 w-10 h-10 flex items-center justify-center rounded-lg mr-4 font-black">
                                        <i className="fa-solid fa-chart-line"></i>
                                    </div>
                                    <div>
                                        <p className="text-gray-900 font-bold text-[16px]">TRL 7~8 단계 달성 (현장 테스트)</p>
                                        <p className="text-gray-500 text-[16px] mt-1">통계적 검증력 확보 표본 수 + 앱 패키징 완료</p>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Partners / Institutional execution */}
                    <FadeIn delay={300}>
                        <GlassCard className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white border-none rounded-[2rem] p-6 h-full relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 opacity-10 text-[150px]">
                                <i className="fa-solid fa-handshake"></i>
                            </div>
                            <h4 className="text-[20px] font-black text-white mb-4 relative z-10 flex items-center gap-3">
                                <i className="fa-solid fa-building-columns text-blue-300"></i> 현장 수행 기관 파트너십
                            </h4>
                            
                            <p className="text-blue-100 text-[16px] mb-6 font-medium relative z-10 leading-relaxed word-keep">
                                단순히 앱을 만든 것이 아니라, 실제 현장에서 서비스를 가장 필요로 하는 시니어들과 함께 5개 핵심 기관에서 필드 테스트를 완료했습니다.
                            </p>

                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 relative z-10 mt-6">
                                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center justify-center text-center font-bold text-[16px] border border-white/20">
                                    대한노인회
                                </div>
                                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center justify-center text-center font-bold text-[16px] border border-white/20">
                                    강북구가족센터
                                </div>
                                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center justify-center text-center font-bold text-[16px] border border-white/20 word-keep">
                                    길음종합사회복지관
                                </div>
                                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center justify-center text-center font-bold text-[16px] border border-white/20 word-keep">
                                    생명의전화종합사회복지관
                                </div>
                                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center justify-center text-center font-bold text-[16px] border border-white/20 word-keep">
                                    강북구종합노인복지관
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>
            </div>
        </SectionWrapper>
    );
};
