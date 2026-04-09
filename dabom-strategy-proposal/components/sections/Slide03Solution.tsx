import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide03Solution: React.FC = () => {
    return (
        <SectionWrapper id="slide03-solution" className="bg-[#FBFBFD]" pageNumber={3}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            SOLUTION · 과학적 근거
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        기술 선택에는 과학적 필연성이 있습니다, <span className="text-blue-600 underline underline-offset-8 decoration-4">'자서전적 기억 훈련'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        시니어 우울증의 가장 강력한 비약물 · 비대면 근거기반 치료법
                    </p>
                </FadeIn>

                <div className="grid grid-cols-2 gap-4 w-full mb-2 flex-1 min-h-0">
                    {/* Left - Problem (Red) */}
                    <FadeIn delay={100} className="flex flex-col">
                        <GlassCard className="bg-gray-50/30 border border-blue-200 rounded-[2rem] p-6 h-full shadow-sm relative overflow-hidden">
                            
                            <h3 className="text-[20px] font-black text-blue-600 mb-6 flex items-center gap-2">
                                <i className="fa-solid fa-circle-exclamation"></i> 문제: 노화 악순환 3단계
                            </h3>
                            
                            <div className="flex flex-col items-center flex-1 justify-center relative">
                                <div className="w-full bg-white border border-red-100 rounded-xl p-3 mb-2 shadow-sm z-10 relative text-center">
                                    <div className="text-red-400 font-bold text-[16px] mb-1">① 감소</div>
                                    <div className="text-gray-900 font-bold text-[20px]">기억 밀도 감소</div>
                                    <div className="text-gray-500 text-[16px] mt-1">일상 반복, 새 경험 ↓</div>
                                </div>
                                <i className="fa-solid fa-arrow-down text-red-300 text-[24px] mb-4"></i>
                                
                                <div className="w-full bg-white border border-red-100 rounded-xl p-3 mb-2 shadow-sm z-10 relative text-center">
                                    <div className="text-red-400 font-bold text-[16px] mb-1">② 약화</div>
                                    <div className="text-gray-900 font-bold text-[20px]">전두엽 기능 약화</div>
                                    <div className="text-gray-500 text-[16px] mt-1">일화기억 · 기억탐색 ↓</div>
                                </div>
                                <i className="fa-solid fa-arrow-down text-red-300 text-[24px] mb-4"></i>
                                
                                <div className="w-full bg-white border-2 border-blue-200 rounded-xl p-5 shadow-sm z-10 relative text-center bg-gray-50">
                                    <div className="text-blue-600 font-bold text-[16px] mb-1">③ 심화</div>
                                    <div className="text-blue-600 font-black text-[20px]">기억 일반화 → 우울 악순환</div>
                                    <div className="text-blue-600 text-[16px] mt-1 font-bold">부정적 반추 형성</div>
                                </div>
                                
                                {/* Loop Arrow representing the cycle */}
                                <svg className="absolute w-[calc(100%+60px)] h-full top-0 -left-[30px] z-0 opacity-20 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <path d="M50 90 L20 90 C 10 90, 5 80, 5 50 C 5 20, 10 10, 20 10 L50 10" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                                </svg>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Right - Solution (Green) */}
                    <FadeIn delay={200} className="flex flex-col">
                        <GlassCard className="bg-gray-50/50 border border-blue-200 rounded-[2rem] p-6 h-full shadow-sm relative overflow-hidden">
                            
                            <h3 className="text-[20px] font-black text-blue-600 mb-6 flex items-center gap-2">
                                <i className="fa-solid fa-leaf"></i> 솔루션: 자서전적 기억 훈련 4단계
                            </h3>
                            
                            <div className="flex flex-col items-center flex-1 justify-center relative">
                                <div className="w-full bg-white border border-green-100 rounded-xl p-3 mb-2 shadow-sm z-10 relative flex items-center gap-6">
                                    <div className="bg-gray-50 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center font-black">1</div>
                                    <div className="flex-1">
                                        <div className="text-gray-900 font-bold text-[16px]">감정 단서 제시</div>
                                        <div className="text-gray-500 text-[16px]">긍정·부정·중립 단어/사진</div>
                                    </div>
                                </div>
                                <i className="fa-solid fa-arrow-down text-green-400 text-[16px] mb-3"></i>
                                
                                <div className="w-full bg-white border border-green-100 rounded-xl p-3 mb-2 shadow-sm z-10 relative flex items-center gap-6">
                                    <div className="bg-gray-50 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center font-black">2</div>
                                    <div className="flex-1">
                                        <div className="text-gray-900 font-bold text-[16px]">일반적 기억 감지</div>
                                        <div className="text-gray-500 text-[16px]">AI가 구체성 부족 자동 판단</div>
                                    </div>
                                </div>
                                <i className="fa-solid fa-arrow-down text-green-400 text-[16px] mb-3"></i>
                                
                                <div className="w-full bg-white border border-green-100 rounded-xl p-3 mb-2 shadow-sm z-10 relative flex items-center gap-6">
                                    <div className="bg-gray-50 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center font-black">3</div>
                                    <div className="flex-1">
                                        <div className="text-gray-900 font-bold text-[16px]">구체화 프롬프트</div>
                                        <div className="text-gray-500 text-[16px]">"언제, 어디서, 무엇을 하셨나요?"</div>
                                    </div>
                                </div>
                                <i className="fa-solid fa-arrow-down text-blue-600 text-[20px] mb-3 font-bold"></i>
                                
                                <div className="w-full bg-blue-600 border border-green-700 rounded-xl p-4 shadow-md z-10 relative flex items-center gap-6 shadow-blue-200 text-white">
                                    <div className="bg-white text-blue-600 w-10 h-10 rounded-full flex items-center justify-center font-black shadow-inner">4</div>
                                    <div className="flex-1">
                                        <div className="font-black text-[20px]">구체적 기억 인출 달성</div>
                                        <div className="text-green-100 text-[16px]">생생한 회상을 통해 뇌 기능 활성화</div>
                                    </div>
                                    <i className="fa-solid fa-check-circle text-white text-[24px]"></i>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>

                {/* Bottom - 3 Mechanisms */}
                <FadeIn delay={300}>
                    <div className="bg-white border text-center border-gray-200 rounded-[2rem] shadow-sm overflow-hidden py-4 px-6 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gray-900 text-white font-bold px-6 py-1 rounded-b-xl shadow-sm text-[15px]">
                            우울 완화 3대 메커니즘
                        </div>
                        
                        <div className="grid grid-cols-3 gap-6 mt-4">
                            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 text-center">
                                <div className="w-12 h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-2 text-[20px]">
                                    <i className="fa-solid fa-ban"></i>
                                </div>
                                <h4 className="text-[20px] font-black text-gray-900 mb-3 word-keep">부정적 반추 차단</h4>
                                <p className="text-[16px] text-gray-600 leading-relaxed word-keep">
                                    기억 구체성 향상 →<br/><span className="bg-blue-100 px-1 py-0.5 rounded font-bold text-blue-700">만성적 반추 사고 감소</span>
                                </p>
                            </div>
                            
                            <div className="p-4 bg-gray-50/50 rounded-2xl border border-purple-100 text-center">
                                <div className="w-12 h-12 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2 text-[20px]">
                                    <i className="fa-solid fa-network-wired"></i>
                                </div>
                                <h4 className="text-[20px] font-black text-gray-900 mb-3 word-keep">신경망 연결성 강화</h4>
                                <p className="text-[16px] text-gray-600 leading-relaxed word-keep">
                                    디폴트 모드 네트워크 연결성↑<br/>→ <span className="bg-gray-50 px-1 py-0.5 rounded font-bold text-blue-600">정서 처리 최적화</span>
                                </p>
                            </div>
                            
                            <div className="p-4 bg-gray-50/50 rounded-2xl border border-orange-100 text-center">
                                <div className="w-12 h-12 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2 text-[20px]">
                                    <i className="fa-solid fa-hands-holding-child"></i>
                                </div>
                                <h4 className="text-[20px] font-black text-gray-900 mb-3 word-keep">자기 통합감 형성</h4>
                                <p className="text-[16px] text-gray-600 leading-relaxed word-keep">
                                    고통스러운 과거도<br/>내 인생의 일부로 수용 → <span className="bg-gray-50 px-1 py-0.5 rounded font-bold text-blue-600">근본적 개선</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </FadeIn>

                <div className="mt-4 text-right text-[16px] text-gray-400">
                    <p>출처: 자서전적 기억 훈련 효과 논문 (KU마음건강연구소)</p>
                </div>
            </div>
        </SectionWrapper>
    );
};
