import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide02Problem: React.FC = () => {
    return (
        <SectionWrapper id="slide02-problem" className="bg-[#F8F9FA]" pageNumber={2}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            PROBLEM · 서비스 시작 동기
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        센터를 직접 운영해보니, 오프라인만으로는 <span className="text-blue-600 underline underline-offset-8 decoration-4">'절대 해결할 수 없었습니다'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        MINDEEP 현장에서 발견한 구조적 한계 → AI 디지털 전환의 필연성
                    </p>
                </FadeIn>

                <div className="grid grid-cols-2 gap-8 w-full">
                    {/* Left Column */}
                    <FadeIn delay={100} className="flex flex-col gap-6">
                        <h3 className="text-[22px] font-black text-gray-900 border-b-2 border-blue-200 pb-2 inline-block self-start">MINDEEP 현장에서 발견한 3대 한계</h3>
                        <GlassCard className="bg-white border text-center border-gray-200 rounded-[2rem] shadow-sm overflow-hidden p-0 h-full">
                            <div className="flex flex-col divide-y divide-gray-100 h-full">
                                <div className="flex flex-1 items-center p-6 bg-gray-50/30">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-black text-[20px] mr-6">1</div>
                                    <div className="flex-1 text-left">
                                        <h4 className="text-[20px] font-bold text-gray-900 mb-2">접근성의 벽</h4>
                                        <p className="text-gray-600 text-[16px] word-keep bg-white p-3 rounded-xl border border-red-100 shadow-sm leading-relaxed">
                                            "강남 센터까지 올 수 있는 시니어는 극소수 — 지방·거동 불편 시니어는 접근 불가"
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-1 items-center p-6 bg-gray-50/30">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-black text-[20px] mr-6">2</div>
                                    <div className="flex-1 text-left">
                                        <h4 className="text-[20px] font-bold text-gray-900 mb-2">공급의 한계</h4>
                                        <p className="text-gray-600 text-[16px] word-keep bg-white p-3 rounded-xl border border-gray-100 shadow-sm leading-relaxed">
                                            "상담 대기가 밀린다 — 임상심리전문가 인력으로는 수요를 감당할 수 없다"
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-1 items-center p-6 bg-gray-50/30">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-black text-[20px] mr-6">3</div>
                                    <div className="flex-1 text-left">
                                        <h4 className="text-[20px] font-bold text-gray-900 mb-2">지속성의 문제</h4>
                                        <p className="text-gray-600 text-[16px] word-keep bg-white p-3 rounded-xl border border-red-100 shadow-sm leading-relaxed">
                                            "1회 상담은 효과 있지만, 주 1~2회 방문 유지하는 시니어는 소수 — 교통·비용·체력이 장벽"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Right Column */}
                    <FadeIn delay={200} className="flex flex-col gap-6">
                        <h3 className="text-[22px] font-black text-gray-900 border-b-2 border-gray-400 pb-2 inline-block self-start">시장 데이터가 뒷받침합니다</h3>
                        <GlassCard className="bg-gray-900 text-white border-0 rounded-[2rem] shadow-md p-6 h-full flex flex-col justify-center">
                            <div className="bg-gray-800 rounded-2xl p-6 text-center mb-6">
                                <div className="text-red-400 font-bold text-[16px] mb-1">초고령사회 2025 진입</div>
                                <div className="text-[32px] font-black tracking-tight">1,051만 <span className="text-[20px] font-medium text-gray-400 tracking-normal">65세+ 인구</span></div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="bg-gray-800 rounded-2xl p-5 border border-gray-700">
                                    <div className="text-red-400 font-bold text-[28px] mb-1">119만</div>
                                    <div className="text-gray-300 text-[16px]">우울증상 시니어<br/><span className="text-gray-500 text-[16px]">(독거 16.1%)</span></div>
                                </div>
                                <div className="bg-gray-800 rounded-2xl p-5 border border-gray-700">
                                    <div className="text-red-400 font-bold text-[28px] mb-1">73%</div>
                                    <div className="text-gray-300 text-[16px]">문제 경험 후<br/>병원 미방문</div>
                                </div>
                                <div className="bg-gray-800 rounded-2xl p-5 border border-gray-700">
                                    <div className="text-red-400 font-bold text-[28px] mb-1">0.08명</div>
                                    <div className="text-gray-300 text-[16px]">정신과의사 / 천명<br/><span className="text-gray-500 text-[16px]">(OECD 평균의 44%)</span></div>
                                </div>
                                <div className="bg-gray-800 rounded-2xl p-5 border border-gray-700">
                                    <div className="text-red-400 font-bold text-[28px] mb-1">49.4%</div>
                                    <div className="text-gray-300 text-[16px]">'주변 시선'이<br/>치료 최대 우려</div>
                                </div>
                            </div>
                            <div className="text-center mt-6">
                                <span className="inline-block bg-red-900/50 text-red-300 px-4 py-2 rounded-xl text-[16px] border border-red-800 font-bold">
                                    59.4명 : 80세+ 자살률 / 10만명 (OECD 1위)
                                </span>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>

                <FadeIn delay={300} className="mt-4">
                    <div className="bg-white border-2 border-gray-200 rounded-3xl p-6 text-center shadow-lg relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 text-white font-bold p-6 rounded-full shadow-md text-[16px]">
                            전환 흐름
                        </div>
                        <div className="flex items-center justify-center gap-6 mt-2">
                            <div className="text-gray-500 font-bold text-[16px] bg-gray-100 px-4 py-2 rounded-lg">MINDEEP 오프라인</div>
                            <i className="fa-solid fa-arrow-right text-gray-400"></i>
                            <div className="text-gray-500 font-bold text-[16px] bg-gray-100 px-4 py-2 rounded-lg">효과는 검증됨</div>
                            <i className="fa-solid fa-arrow-right text-gray-400"></i>
                            <div className="text-red-400 font-bold text-[16px] bg-gray-50 px-4 py-2 rounded-lg border border-red-100">스케일 불가</div>
                            <i className="fa-solid fa-arrow-right text-blue-600 text-[20px]"></i>
                            <div className="bg-blue-600 text-white font-black text-[20px] px-6 py-3 rounded-xl shadow-md">
                                "AI 디지털 앱으로 전환하면 24시간 · 전국 · 저비용으로 전달할 수 있다"
                            </div>
                            <i className="fa-solid fa-arrow-right text-blue-600 text-[20px]"></i>
                            <div className="bg-blue-600 text-white font-black text-[20px] px-6 py-3 rounded-xl shadow-md">
                                그래서 '다봄'을 만들었다
                            </div>
                        </div>
                    </div>
                </FadeIn>

                <div className="mt-4 text-right text-[16px] text-gray-400">
                    <p>출처: 통계청 2025 / 보건복지부 2023·2024 / OECD 2021</p>
                </div>
            </div>
        </SectionWrapper>
    );
};
