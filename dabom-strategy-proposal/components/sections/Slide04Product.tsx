import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide04Product: React.FC = () => {
    return (
        <SectionWrapper id="slide04-product" className="bg-[#F8F9FA]" pageNumber={4}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            PRODUCT · 서비스 구성 & UX
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        검진에서 훈련, 개선 측정까지 — 과학적 <span className="text-blue-600 underline underline-offset-8 decoration-4">'풀사이클 멘탈케어'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        전문성(검진·훈련) + 재미(정원·리워드) + 지속성(PUSH·사진첩)의 3축 구조
                    </p>
                </FadeIn>

                {/* 3 Pillars */}
                <div className="grid grid-cols-3 gap-6 w-full mb-6 relative">
                    {/* Pillar 1 */}
                    <FadeIn delay={100} className="flex flex-col h-full">
                        <GlassCard className="bg-white border-t-4 border-t-purple-500 border-gray-200 rounded-2xl shadow-sm overflow-hidden p-0 h-full flex flex-col">
                            <div className="bg-gray-50 py-4 text-center border-b border-gray-100 relative">
                                <h3 className="text-[20px] font-black text-blue-600">마음건강 패키지 <span className="text-purple-400 font-medium">(핵심)</span></h3>
                            </div>
                            <div className="p-4 flex-1 flex flex-col gap-6">
                                <div>
                                    <h4 className="text-[17px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <i className="fa-solid fa-comments text-purple-400"></i> 다봄이와 기억 찾기
                                    </h4>
                                    <ul className="text-[16px] text-gray-600 leading-relaxed font-medium flex flex-col gap-2">
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-check text-purple-300 mt-1 text-[16px]"></i> AI 챗봇 — 자서전적 기억 훈련</li>
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-check text-purple-300 mt-1 text-[16px]"></i> 음성 입력 · 사진 연동 · 공감 피드백</li>
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-check text-purple-300 mt-1 text-[16px]"></i> 자체 AI 모델 + 특허</li>
                                    </ul>
                                </div>
                                <div className="border-t border-dashed border-gray-200 pt-5">
                                    <h4 className="text-[17px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <i className="fa-solid fa-paste text-purple-400"></i> 마음 건강 검진
                                    </h4>
                                    <ul className="text-[16px] text-gray-600 leading-relaxed font-medium flex flex-col gap-2">
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-check text-purple-300 mt-1 text-[16px]"></i> MHS:D 우울 (한국심리학회 공인)</li>
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-check text-purple-300 mt-1 text-[16px]"></i> MHS:A 불안 (한국심리학회 공인)</li>
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-check text-purple-300 mt-1 text-[16px]"></i> CORE 핵심활력지수</li>
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-check text-purple-300 mt-1 text-[16px]"></i> 마음 컨디션 리포트 (상태 변화 추이)</li>
                                    </ul>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Pillar 2 */}
                    <FadeIn delay={200} className="flex flex-col h-full">
                        <GlassCard className="bg-white border-t-4 border-t-orange-500 border-gray-200 rounded-2xl shadow-sm overflow-hidden p-0 h-full flex flex-col">
                            <div className="bg-gray-50 py-4 text-center border-b border-gray-100 relative">
                                <h3 className="text-[20px] font-black text-blue-600">두뇌건강 패키지 <span className="text-orange-400 font-medium">(인지훈련)</span></h3>
                            </div>
                            <div className="p-4 flex-1 flex flex-col gap-6">
                                <div>
                                    <h4 className="text-[17px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <i className="fa-solid fa-brain text-orange-400"></i> 두뇌 건강 운동 6종
                                    </h4>
                                    <div className="grid grid-cols-2 gap-x-2 gap-y-3">
                                        <div className="flex items-center gap-2 text-[16px] text-gray-600 font-medium bg-gray-50/50 p-2 rounded-lg border border-orange-100/50">
                                            <div className="w-5 h-5 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-[16px]">1</div>
                                            <span>숫자 순서</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[16px] text-gray-600 font-medium bg-gray-50/50 p-2 rounded-lg border border-orange-100/50">
                                            <div className="w-5 h-5 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-[16px]">2</div>
                                            <span>숫자 거꾸로</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[16px] text-gray-600 font-medium bg-gray-50/50 p-2 rounded-lg border border-orange-100/50">
                                            <div className="w-5 h-5 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-[16px]">3</div>
                                            <span>단어 따라하기</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[16px] text-gray-600 font-medium bg-gray-50/50 p-2 rounded-lg border border-orange-100/50">
                                            <div className="w-5 h-5 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-[16px]">4</div>
                                            <span>단어 회상</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[16px] text-gray-600 font-medium bg-gray-50/50 p-2 rounded-lg border border-orange-100/50">
                                            <div className="w-5 h-5 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-[16px]">5</div>
                                            <span>단어 분류</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[16px] text-gray-600 font-medium bg-gray-50/50 p-2 rounded-lg border border-orange-100/50">
                                            <div className="w-5 h-5 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-[16px]">6</div>
                                            <span>이야기 기억</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="border-t border-dashed border-gray-200 mt-auto pt-5 bg-gray-50/30 -mx-6 px-6 -mb-6 pb-6 mt-1">
                                    <ul className="text-[16px] text-gray-700 font-bold flex flex-col gap-2">
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-angles-up text-orange-400 mt-1 text-[16px]"></i> 난이도 자동 조정 시스템</li>
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-user-check text-orange-400 mt-1 text-[16px]"></i> 결과 기반 개인화 설정</li>
                                    </ul>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Pillar 3 */}
                    <FadeIn delay={300} className="flex flex-col h-full">
                        <GlassCard className="bg-white border-t-4 border-t-blue-500 border-gray-200 rounded-2xl shadow-sm overflow-hidden p-0 h-full flex flex-col">
                            <div className="bg-blue-50 py-4 text-center border-b border-gray-100 relative">
                                <h3 className="text-[20px] font-black text-blue-700">지속성 패키지 <span className="text-blue-400 font-medium">(리텐션)</span></h3>
                            </div>
                            <div className="p-4 flex-1 flex flex-col gap-6">
                                <div>
                                    <h4 className="text-[17px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <i className="fa-solid fa-seedling text-blue-400"></i> 기억의 정원
                                    </h4>
                                    <ul className="text-[16px] text-gray-600 leading-relaxed font-medium flex flex-col gap-3">
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-gamepad text-blue-300 mt-1 text-[16px]"></i> 게이미피케이션 & 리워드</li>
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-droplet text-blue-300 mt-1 text-[16px]"></i> 물방울 적립 → 캐릭터 성장</li>
                                        <li className="bg-blue-50/50 p-2 rounded-lg border border-blue-100 text-[16px] flex items-center justify-between mt-1">
                                            <span>씨앗</span><i className="fa-solid fa-angle-right text-blue-200"></i>
                                            <span>새싹</span><i className="fa-solid fa-angle-right text-blue-200"></i>
                                            <span>어린잎</span><i className="fa-solid fa-angle-right text-blue-200"></i>
                                            <span>무성한잎</span><i className="fa-solid fa-angle-right text-blue-200"></i>
                                            <span>꽃</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="border-t border-dashed border-gray-200 pt-5">
                                    <h4 className="text-[17px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <i className="fa-solid fa-images text-blue-400"></i> 사진첩 & 리마인드
                                    </h4>
                                    <ul className="text-[16px] text-gray-600 leading-relaxed font-medium flex flex-col gap-2">
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-bell text-blue-300 mt-1 text-[16px]"></i> 기억 기록 + PUSH 알림 재진입</li>
                                        <li className="flex items-start gap-2"><i className="fa-solid fa-microchip text-blue-300 mt-1 text-[16px]"></i> AI 기억 요약 저장</li>
                                    </ul>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>

                {/* Insight Box */}
                <FadeIn delay={400} className="mb-6">
                    <div className="bg-gray-50 border border-blue-200 rounded-xl p-4 text-center">
                        <p className="text-blue-600 text-[16px] font-bold">
                            <i className="fa-solid fa-lightbulb text-blue-600 mr-2"></i>
                            두뇌건강이 왜 정서케어 앱에? — JAMA 2024 (8,268명): 우울↔인지 양방향 인과관계 입증. 양쪽을 동시에 끊어야 합니다.
                        </p>
                    </div>
                </FadeIn>

                {/* Mockups Placeholder */}
                <FadeIn delay={500}>
                    <div className="grid grid-cols-4 gap-6 mb-4 mt-2">
                        <div className="bg-white border text-center border-gray-200 rounded-2xl shadow-sm overflow-hidden h-40 flex items-center justify-center text-gray-400 font-bold text-[20px]">
                            [챗봇 대화 목업]
                        </div>
                        <div className="bg-white border text-center border-gray-200 rounded-2xl shadow-sm overflow-hidden h-40 flex items-center justify-center text-gray-400 font-bold text-[20px]">
                            [검진 리포트 목업]
                        </div>
                        <div className="bg-white border text-center border-gray-200 rounded-2xl shadow-sm overflow-hidden h-40 flex items-center justify-center text-gray-400 font-bold text-[20px]">
                            [두뇌운동 목업]
                        </div>
                        <div className="bg-white border text-center border-gray-200 rounded-2xl shadow-sm overflow-hidden h-40 flex items-center justify-center text-gray-400 font-bold text-[20px]">
                            [기억의 정원 목업]
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-8 mt-2 text-center text-[16px]">
                        <div className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full font-bold">
                            <i className="fa-solid fa-microphone text-purple-400 mr-1"></i> 시니어 최적화: 음성 입력 · 사진 연동 · 리마인드 알림
                        </div>
                        <div className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full font-bold">
                            <i className="fa-solid fa-heart text-red-400 mr-1"></i> 공감 중심 설계: 타인 비교 없이 '나의 변화'에 집중하는 리포트
                        </div>
                    </div>
                </FadeIn>
            </div>
        </SectionWrapper>
    );
};
