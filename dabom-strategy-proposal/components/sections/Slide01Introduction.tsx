import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide01Introduction: React.FC = () => {
    return (
        <SectionWrapper id="slide01-introduction" className="bg-[#FBFBFD]" pageNumber={1}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            INTRODUCTION · 회사 개요
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        시니어 마음건강 시장에서 <span className="text-blue-600 underline underline-offset-8 decoration-4">'이미 매출을 내고 있는'</span> 팀
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        서울 마음건강 센터 운영 × AI 기술 파트너십 — 검증된 현장 위에 AI로 스케일업합니다.
                    </p>
                </FadeIn>

                <div className="flex flex-col gap-6 w-full">
                    <FadeIn delay={100}>
                        <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-sm overflow-hidden p-0">
                            <div className="grid grid-cols-[1fr_2fr_2fr] bg-gray-50/80 border-b border-gray-200 py-4 px-6 text-[16px] font-bold text-gray-600">
                                <div className="text-center"></div>
                                <div className="text-left text-blue-600 text-[20px]">MINDEEP (마인딥)</div>
                                <div className="text-left text-blue-600 text-[20px]">이트라이브</div>
                            </div>
                            
                            <div className="grid grid-cols-[1fr_2fr_2fr] border-b border-gray-100 py-5 px-6 items-center">
                                <div className="text-center font-bold text-gray-900 text-[16px] bg-gray-50 py-2 rounded-lg mx-4">주체</div>
                                <div className="text-left text-gray-800 text-[16px] font-bold">마음건강케이유(주) — 고려대 교원창업 (2021)</div>
                                <div className="text-left text-gray-800 text-[16px] font-bold">AI/LLM 개발 · 앱 개발 · 마케팅</div>
                            </div>
                            <div className="grid grid-cols-[1fr_2fr_2fr] border-b border-gray-100 py-5 px-6 items-center bg-gray-50/30">
                                <div className="text-center font-bold text-gray-900 text-[16px] bg-white border border-gray-100 py-2 rounded-lg mx-4">센터</div>
                                <div className="text-left text-gray-700 text-[16px]">강남센터 (삼성로107길) + 안암센터 (고려대 국제관)</div>
                                <div className="text-left text-gray-700 text-[16px]">자체 LLM 서버 운영</div>
                            </div>
                            <div className="grid grid-cols-[1fr_2fr_2fr] border-b border-gray-100 py-5 px-6 items-center">
                                <div className="text-center font-bold text-gray-900 text-[16px] bg-gray-50 py-2 rounded-lg mx-4">서비스</div>
                                <div className="text-left text-gray-700 text-[16px]">CBT 상담 · 심리검진 · 전문가 교육 · 워크샵</div>
                                <div className="text-left text-gray-700 text-[16px]">2025.08 공식 MOU 체결</div>
                            </div>
                            <div className="grid grid-cols-[1fr_2fr_2fr] border-b border-gray-100 py-5 px-6 items-center bg-blue-50/30">
                                <div className="text-center font-bold text-blue-800 text-[16px] bg-white border border-blue-100 py-2 rounded-lg mx-4">매출</div>
                                <div className="text-left font-black text-blue-700 text-[20px]">연 약 [N]억원 (2025 기준)</div>
                                <div className="text-left font-black text-blue-700 text-[20px]">연 약 12억원 (2025 기준)</div>
                            </div>
                            <div className="grid grid-cols-[1fr_2fr_2fr] border-b border-gray-100 py-5 px-6 items-center">
                                <div className="text-center font-bold text-gray-900 text-[16px] bg-gray-50 py-2 rounded-lg mx-4">인증</div>
                                <div className="text-left text-gray-700 text-[16px]">2024.11 혁신성장형 벤처기업 인증</div>
                                <div className="text-left text-gray-700 text-[16px]">AI 모델 4.8억원 투자</div>
                            </div>
                            <div className="grid grid-cols-[1fr_2fr_2fr] py-5 px-6 items-center bg-gray-50/30">
                                <div className="text-center font-bold text-gray-900 text-[16px] bg-white border border-gray-100 py-2 rounded-lg mx-4">기반</div>
                                <div className="text-left text-gray-700 text-[16px]">KU마음건강연구소 (2005~ / 20년 연구)</div>
                                <div className="text-left font-bold text-blue-600 text-[16px]">14만건 자서전적 기억 데이터 학습</div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    <FadeIn delay={200} className="mt-4">
                        <div className="grid grid-cols-4 gap-6">
                            <div className="bg-white border-2 border-gray-100 rounded-2xl py-4 flex items-center justify-center text-center font-bold text-gray-800 text-[16px] shadow-sm">
                                <i className="fa-solid fa-building mr-2 text-blue-500"></i> 센터 2개소 서울 운영 중
                            </div>
                            <div className="bg-white border-2 border-blue-100 rounded-2xl py-4 flex items-center justify-center text-center font-bold text-blue-800 text-[16px] shadow-sm">
                                <i className="fa-solid fa-arrow-trend-down mr-2 text-blue-500"></i> 우울 40%↓ RCT 검증
                            </div>
                            <div className="bg-white border-2 border-purple-100 rounded-2xl py-4 flex items-center justify-center text-center font-bold text-blue-600 text-[16px] shadow-sm">
                                <i className="fa-solid fa-certificate mr-2 text-blue-600"></i> 특허 4건 (등록2+출원2)
                            </div>
                            <div className="bg-white border-2 border-gray-100 rounded-2xl py-4 flex items-center justify-center text-center font-bold text-gray-800 text-[16px] shadow-sm">
                                <i className="fa-solid fa-microscope mr-2 text-blue-500"></i> 연구 20년 KU연구소
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={300} className="mt-6">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 text-center shadow-sm">
                            <p className="text-[20px] font-black text-gray-900">
                                다봄 — <span className="text-blue-600">"AI 자서전적 기억 훈련으로 시니어 우울·불안을 해결하는 마음건강 앱"</span>
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </SectionWrapper>
    );
};
