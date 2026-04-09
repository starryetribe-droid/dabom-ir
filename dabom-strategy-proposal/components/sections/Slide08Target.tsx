import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide08Target: React.FC = () => {
    return (
        <SectionWrapper id="slide08-target" className="bg-[#F8F9FA]" pageNumber={8}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            TARGET · 목표 고객
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        경제력 + 의지 + 디지털 수용성을 모두 갖춘, <span className="text-blue-600 underline underline-offset-8 decoration-4">'액티브 시니어'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        구체적이고 좁은 타겟 — 결제 전환율이 가장 높은 세그먼트
                    </p>
                </FadeIn>

                <div className="grid grid-cols-2 gap-8 w-full">
                    {/* Left - Matrix */}
                    <FadeIn delay={100} className="flex flex-col">
                        <h3 className="text-[20px] font-black text-gray-900 border-b-2 border-blue-200 pb-2 inline-block self-start mb-6">고객 세분화 매트릭스 (2×2)</h3>
                        <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-sm p-4 flex-1 flex items-center justify-center">
                            <div className="grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-2 w-full h-full max-h-[300px]">
                                {/* Header Blank */}
                                <div className="text-center font-bold text-gray-400 text-[16px] self-end justify-self-center pb-2">활력 \ 소비활동</div>
                                
                                {/* Col Headers */}
                                <div className="bg-gray-100 rounded-t-xl flex items-center justify-center font-bold text-gray-700">높은 소비·활동</div>
                                <div className="bg-gray-100 rounded-t-xl flex items-center justify-center font-bold text-gray-700">낮은 소비·활동</div>
                                
                                {/* Row 1 */}
                                <div className="bg-gray-100 rounded-l-xl flex items-center justify-center font-bold text-gray-700 px-4 text-center writing-mode-vertical">높은 활력</div>
                                <div className="bg-gray-50 border-2 border-blue-200 rounded-xl flex flex-col items-center justify-center shadow-inner relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-yellow-400/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                    <i className="fa-solid fa-star text-blue-600 text-[24px] mb-2 z-10"></i>
                                    <div className="font-black text-blue-600 text-[20px] z-10">Active Senior</div>
                                    <div className="font-bold text-blue-600 text-[16px] mt-1 z-10">핵심 타겟</div>
                                </div>
                                <div className="bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center flex-col">
                                    <div className="font-bold text-gray-500 text-[20px]">Pre-senior</div>
                                </div>
                                
                                {/* Row 2 */}
                                <div className="bg-gray-100 rounded-l-xl flex items-center justify-center font-bold text-gray-700 px-4 text-center writing-mode-vertical">낮은 활력</div>
                                <div className="bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center flex-col">
                                    <div className="font-bold text-gray-500 text-[20px]">Other Senior</div>
                                </div>
                                <div className="bg-gray-200 border border-gray-300 rounded-xl flex items-center justify-center flex-col">
                                    <div className="font-bold text-gray-400 text-[20px]">Silver</div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Right - Why Active Senior */}
                    <FadeIn delay={200} className="flex flex-col">
                        <h3 className="text-[20px] font-black text-gray-900 border-b-2 border-gray-400 pb-2 inline-block self-start mb-6">왜 액티브 시니어인가</h3>
                        <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-sm p-0 flex-1 overflow-hidden">
                            <div className="flex flex-col divide-y divide-gray-100 h-full">
                                <div className="p-4 flex items-center gap-6 bg-gray-50/30">
                                    <div className="w-14 h-14 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-black text-[22px] shrink-0 border border-blue-200">01</div>
                                    <div className="flex-1">
                                        <div className="font-black text-gray-900 text-[20px] mb-1">경제력 + 의지 <span className="text-blue-600 font-bold ml-2 text-[16px]">= 결제 전환율 최고</span></div>
                                    </div>
                                    <div className="text-right shrink-0 bg-white px-3 py-2 border border-yellow-100 rounded-lg shadow-sm">
                                        <span className="font-black text-blue-600">86.3%</span>
                                        <div className="text-gray-500 text-[16px] font-bold">건강관리 노력 의지</div>
                                    </div>
                                </div>
                                
                                <div className="p-4 flex items-center gap-6">
                                    <div className="w-14 h-14 bg-gray-100 text-gray-500 rounded-full flex items-center justify-center font-black text-[22px] shrink-0">02</div>
                                    <div className="flex-1">
                                        <div className="font-black text-gray-900 text-[20px] mb-1"><span className="text-blue-600">78.1%</span> 새 트렌드 적응</div>
                                        <div className="text-gray-500 text-[16px]">디지털 수용성과 새로운 브랜드 경험에 열려있음</div>
                                    </div>
                                    <div className="text-right shrink-0 bg-white px-3 py-2 border border-gray-200 rounded-lg shadow-sm">
                                        <span className="font-black text-gray-600">81.3%</span>
                                        <div className="text-gray-400 text-[16px] font-bold">브랜드 경험 추구</div>
                                    </div>
                                </div>
                                
                                <div className="p-4 flex items-center gap-6 bg-gray-50/30">
                                    <div className="w-14 h-14 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-black text-[22px] shrink-0 border border-blue-200">03</div>
                                    <div className="flex-1">
                                        <div className="font-black text-gray-900 text-[20px] mb-1">자기해결 동기 명확</div>
                                        <div className="text-gray-500 text-[16px]">가족에게 의지하기보다 스스로 해결하려는 독립성</div>
                                    </div>
                                    <div className="text-right shrink-0 bg-white px-3 py-2 border border-yellow-100 rounded-lg shadow-sm">
                                        <span className="font-black text-blue-600">53.1%</span>
                                        <div className="text-gray-500 text-[16px] font-bold">나를 위한 소비</div>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>

                {/* Bottom - Alternatives & Expansion */}
                <FadeIn delay={300} className="mt-4">
                    <div className="grid grid-cols-2 gap-8">
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex items-start gap-6">
                            <div className="w-12 h-12 bg-gray-100 text-gray-500 rounded-xl flex items-center justify-center text-[20px] shrink-0">
                                <i className="fa-solid fa-ban"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 text-[16px] mb-2 border-b border-gray-100 pb-2">현재 대안의 한계</h4>
                                <ul className="text-[16px] text-gray-600 font-medium flex flex-col gap-1.5">
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-chevron-right text-gray-400 text-[16px]"></i> 상담 5~15만/회 (고비용)</li>
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-chevron-right text-gray-400 text-[16px]"></i> 낙인 우려 49.4% (심리적 접근성 낮음)</li>
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-chevron-right text-gray-400 text-[16px]"></i> 기존 멘탈케어 앱 = MZ세대 중심 설계 (UX 부적합)</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-blue-200 rounded-2xl p-6 shadow-sm flex items-start gap-6">
                            <div className="w-12 h-12 bg-yellow-200 text-blue-600 rounded-xl flex items-center justify-center text-[20px] shrink-0">
                                <i className="fa-solid fa-wallet"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 text-[16px] mb-2 border-b border-blue-200 pb-2 text-yellow-900">추가 수익원: 가족 대리결제 모델</h4>
                                <ul className="text-[16px] text-blue-600 font-medium flex flex-col gap-1.5">
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-chevron-right text-blue-600 text-[16px]"></i> 자녀가 부모를 위해 결제하는 B2B2C 파생 모델</li>
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-chevron-right text-blue-600 text-[16px]"></i> 돌봄 제공자 96%가 가족</li>
                                    <li className="flex items-center gap-2"><i className="fa-solid fa-chevron-right text-blue-600 text-[16px]"></i> 엄마를부탁해 / KB골든라이프 선례 존재</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </SectionWrapper>
    );
};
