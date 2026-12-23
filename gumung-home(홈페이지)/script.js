// ========================================
// 구멍가게이야기 - 전체 진행 관리 JS
// HTML / CSS와 연결되는 통합본
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // 기본 요소
    // ========================================

    const topBtn = document.getElementById("topBtn");
    const submitButton = document.getElementById("requestSubmit");
    const nextStatusButton =
        document.querySelector(".next-status-button");

    const statuses =
        document.querySelectorAll(".status-list .status-item");

    const managerSection =
        document.querySelector(".manager");

    const familyMatchSection =
        document.querySelector(".family-match");

    const agreementSection =
        document.querySelector(".agreement");

    const progressSection =
        document.querySelector(".process");

    const completeSection =
        document.querySelector(".complete");

    const familyConnectButton =
        document.getElementById("familyConnectButton");

    const negotiateButton =
        document.getElementById("negotiateButton");

    const negotiationArea =
        document.getElementById("negotiationArea");

    const agreementCompleteButton =
        document.getElementById("agreementCompleteButton");

    const processCompleteButton =
        document.getElementById("processCompleteButton");


    // ========================================
    // 진행 상태
    // ========================================

    let currentStep = -1;
    let selectedQuoteMethod = "";

    const STORAGE_REQUEST = "requestData";
    const STORAGE_FAMILY = "familyData";
    const STORAGE_AGREEMENT = "agreementData";
    const STORAGE_LANGUAGE = "language";


    // ========================================
    // LocalStorage 안전 처리
    // ========================================

    function getStorage(key) {
        try {
            return JSON.parse(localStorage.getItem(key) || "{}");
        } catch (error) {
            return {};
        }
    }

    function setStorage(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }


    // ========================================
    // 처음 화면
    // ========================================

    [
        managerSection,
        familyMatchSection,
        agreementSection,
        progressSection,
        completeSection
    ].forEach(section => {
        if (section) {
            section.style.display = "none";
        }
    });


    // ========================================
    // 맨 위로
    // ========================================

    if (topBtn) {

        topBtn.style.display = "none";

        window.addEventListener("scroll", () => {
            topBtn.style.display =
                window.scrollY > 100 ? "block" : "none";
        });

        topBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // ========================================
    // 진행 상태 표시
    // ========================================

    function updateStatus() {

        statuses.forEach((status, index) => {

            if (index <= currentStep) {

                status.style.display = "block";
                status.style.background = "#2c7a4b";
                status.style.color = "white";

            } else {

                status.style.display = "none";
            }
        });
    }


    // ========================================
    // 언어 선택
    // ========================================

    window.selectLanguage = function(language) {

        localStorage.setItem(
            STORAGE_LANGUAGE,
            language
        );

        const messages = {
            ko: "한국어가 선택되었습니다.",
            en: "English selected.",
            zh: "已选择中文。"
        };

        alert(
            messages[language] ||
            "언어가 선택되었습니다."
        );

        document.documentElement.lang = language;
    };


    // ========================================
    // 연락 방법
    // ========================================

    const contactButtons =
        document.querySelectorAll(".contact-btn");

    contactButtons.forEach(button => {

        button.addEventListener("click", () => {

            contactButtons.forEach(item => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            const contact =
                button.dataset.contact ||
                button.querySelector("span")?.textContent.trim() ||
                button.textContent.trim();

            const requestData =
                getStorage(STORAGE_REQUEST);

            requestData.contact = contact;

            setStorage(
                STORAGE_REQUEST,
                requestData
            );
        });
    });


    // ========================================
    // 희망 날짜 달력
    // ========================================

    const calendarMonth =
        document.getElementById("calendar-month");

    const calendarDays =
        document.getElementById("calendar-days");

    const selectedDateText =
        document.getElementById("selected-date");

    const prevMonthButton =
        document.getElementById("prev-month");

    const nextMonthButton =
        document.getElementById("next-month");

    let calendarDate = new Date();
    let selectedHopeDate = "";

    const savedRequestData =
        getStorage(STORAGE_REQUEST);

    if (savedRequestData.date) {
        selectedHopeDate =
            savedRequestData.date;
    }


    function renderCalendar() {

        if (!calendarMonth || !calendarDays) {
            return;
        }

        const year =
            calendarDate.getFullYear();

        const month =
            calendarDate.getMonth();

        calendarMonth.textContent =
            `${year}년 ${month + 1}월`;

        calendarDays.innerHTML = "";

        const firstDay =
            new Date(year, month, 1).getDay();

        const lastDate =
            new Date(year, month + 1, 0).getDate();


        // 빈칸
        for (let i = 0; i < firstDay; i++) {

            const empty =
                document.createElement("div");

            empty.className =
                "calendar-empty";

            calendarDays.appendChild(empty);
        }


        // 날짜
        for (
            let day = 1;
            day <= lastDate;
            day++
        ) {

            const button =
                document.createElement("button");

            button.type = "button";
            button.className = "calendar-day";
            button.textContent = day;


            const today = new Date();

            if (
                today.getFullYear() === year &&
                today.getMonth() === month &&
                today.getDate() === day
            ) {
                button.classList.add("today");
            }


            const dateValue =
                `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;


            if (
                selectedHopeDate === dateValue
            ) {
                button.classList.add("selected");
            }


            button.addEventListener("click", () => {

                document
                    .querySelectorAll(".calendar-day")
                    .forEach(item => {
                        item.classList.remove("selected");
                    });

                button.classList.add("selected");

                selectedHopeDate =
                    dateValue;


                if (selectedDateText) {

                    selectedDateText.textContent =
                        `📅 선택한 날짜 : ${year}년 ${month + 1}월 ${day}일`;
                }


                const requestData =
                    getStorage(STORAGE_REQUEST);

                requestData.date =
                    selectedHopeDate;

                setStorage(
                    STORAGE_REQUEST,
                    requestData
                );
            });

            calendarDays.appendChild(button);
        }
    }


    if (prevMonthButton) {

        prevMonthButton.addEventListener("click", () => {

            calendarDate.setMonth(
                calendarDate.getMonth() - 1
            );

            renderCalendar();
        });
    }


    if (nextMonthButton) {

        nextMonthButton.addEventListener("click", () => {

            calendarDate.setMonth(
                calendarDate.getMonth() + 1
            );

            renderCalendar();
        });
    }


    if (
        selectedHopeDate &&
        selectedDateText
    ) {

        const parts =
            selectedHopeDate.split("-");

        if (parts.length === 3) {

            selectedDateText.textContent =
                `📅 선택한 날짜 : ${parts[0]}년 ${Number(parts[1])}월 ${Number(parts[2])}일`;
        }
    }

    renderCalendar();


    // ========================================
    // ① 접수하기
    // ========================================

    if (submitButton) {

        submitButton.addEventListener("click", () => {

            const requestBox =
                document.querySelector(
                    ".request textarea"
                );

            const requestData =
                getStorage(STORAGE_REQUEST);

            const selectedContact =
                document.querySelector(
                    ".contact-btn.selected"
                );


            const request = {

                submittedAt:
                    new Date().toISOString(),

                status:
                    "접수",

                request:
                    requestBox
                        ? requestBox.value.trim()
                        : "",

                date:
                    requestData.date || "",

                contact:
                    selectedContact
                        ? (
                            selectedContact.dataset.contact ||
                            selectedContact.textContent.trim()
                        )
                        : (
                            requestData.contact || ""
                        )
            };


            setStorage(
                STORAGE_REQUEST,
                request
            );


            currentStep = 0;

            updateStatus();


            if (managerSection) {

                managerSection.style.display =
                    "block";


                const savedRequest =
                    document.getElementById(
                        "saved-request"
                    );


                if (savedRequest) {

                    savedRequest.innerHTML = `

                        <div class="request-card">

                            <p>📨 접수 완료</p>

                            <p>
                                📝 요청사항 :
                                ${request.request || "없음"}
                            </p>

                            <p>
                                📅 희망 날짜 :
                                ${request.date || "미선택"}
                            </p>

                            <p>
                                📞 연락 방법 :
                                ${request.contact || "미선택"}
                            </p>

                        </div>
                    `;
                }


                managerSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }


    // ========================================
    // ② 담당 가족 확인
    // ========================================

    function showFamilyMatch() {

        const requestData =
            getStorage(STORAGE_REQUEST);


        if (!familyMatchSection) {
            return;
        }


        familyMatchSection.style.display =
            "block";


        const familyRequest =
            document.getElementById(
                "family-request"
            );

        const familyDate =
            document.getElementById(
                "family-date"
            );

        const familyContact =
            document.getElementById(
                "family-contact"
            );

        const familyRegion =
            document.getElementById(
                "family-region"
            );

        const familyField =
            document.getElementById(
                "family-field"
            );

        const familyManager =
            document.getElementById(
                "family-manager"
            );

        const familySchedule =
            document.getElementById(
                "family-schedule"
            );

        const familyStatus =
            document.getElementById(
                "family-status"
            );


        if (familyRequest) {

            familyRequest.textContent =
                requestData.request || "없음";
        }


        if (familyDate) {

            familyDate.textContent =
                requestData.date || "미선택";
        }


        if (familyContact) {

            familyContact.textContent =
                requestData.contact || "미선택";
        }


        if (familyRegion) {

            familyRegion.textContent =
                "요청 지역 확인 완료";
        }


        if (familyField) {

            familyField.textContent =
                "요청 분야 확인 완료";
        }


        if (familyManager) {

            familyManager.textContent =
                "담당 가족 확인 중";
        }


        if (familySchedule) {

            familySchedule.textContent =
                requestData.date ||
                "일정 협의 중";
        }


        if (familyStatus) {

            familyStatus.textContent =
                "담당 가족 확인 중";
        }


        familyMatchSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }


    // ========================================
    // 견적 방식 선택 화면
    // ========================================

    function createQuoteMethodBox() {

        let box =
            document.getElementById(
                "quote-method-box"
            );


        if (box) {
            return;
        }


        if (!familyConnectButton) {
            return;
        }


        box =
            document.createElement("div");

        box.id =
            "quote-method-box";


        box.innerHTML = `

            <h3>📌 견적 방식</h3>

            <div class="quote-method-list">

                <button
                    type="button"
                    data-quote="📍 방문 견적">
                    📍 방문 견적
                    <small>
                        현장 확인 필요
                    </small>
                </button>

                <button
                    type="button"
                    data-quote="📞 통화 견적">
                    📞 통화 견적
                    <small>
                        전화 상담 필요
                    </small>
                </button>

                <button
                    type="button"
                    data-quote="📷 사진 견적">
                    📷 사진 견적
                    <small>
                        사진 확인 가능
                    </small>
                </button>

                <button
                    type="button"
                    data-quote="💰 바로 견적">
                    💰 바로 견적
                    <small>
                        요청 내용만으로 가능
                    </small>
                </button>

            </div>
        `;


        familyConnectButton.before(box);


        const quoteButtons =
            box.querySelectorAll(
                "[data-quote]"
            );

if (selectedQuoteMethod) {
    quoteButtons.forEach(button => {
        if (button.dataset.quote === selectedQuoteMethod) {
            button.style.background = "#2c7a4b";
            button.style.color = "white";
        }
    });
}


        quoteButtons.forEach(button => {

            button.addEventListener("click", () => {

                quoteButtons.forEach(item => {

                    item.style.background =
                        "white";

                    item.style.color =
                        "#333";
                });


                button.style.background =
                    "#2c7a4b";

                button.style.color =
                    "white";


                selectedQuoteMethod =
                    button.dataset.quote;

                const requestData =
                    getStorage(STORAGE_REQUEST);

                requestData.quoteMethod =
                    selectedQuoteMethod;

                setStorage(
                    STORAGE_REQUEST,
                    requestData
                );
            });
        });
    }


   // ========================================
// ③ 담당 가족 연결
// ========================================
if (familyConnectButton) {
    familyConnectButton.addEventListener
(
        "click",
        () => {

            if (!selectedQuoteMethod) {
                alert(
                    "📌 견적 방식을 먼저 선택해주세요."
                );
                return;
            }

            const requestData =
                getStorage(STORAGE_REQUEST);

            const familyData = {
                manager:
                    "담당 가족 연결 완료",

                schedule:
                    requestData.date ||
                    "일정 협의 중",

                status:
                    "담당 가족 연결 완료",

                quoteMethod:
                    selectedQuoteMethod,

                quoteAmount:
                    "",

                connectedAt:
                    new Date().toISOString()
            };

            setStorage(
                STORAGE_FAMILY,
                familyData
            );

            const familyManager =
                document.getElementById(
                    "family-manager"
                );

            const familySchedule =
                document.getElementById(
                    "family-schedule"
                );

            const familyStatus =
                document.getElementById(
                    "family-status"
                );

            if (familyManager) {
                familyManager.textContent =
                    "담당 가족 연결 완료";
            }

            if (familySchedule) {
                familySchedule.textContent =
                    familyData.schedule;
            }

            if (familyStatus) {
                familyStatus.textContent =
                    "담당 가족 연결 완료";
            }

            familyConnectButton.textContent =
                "✅ 연결 완료";

            familyConnectButton.disabled =
                true;

            currentStep = 2;

            updateStatus();

            showAgreement();
        }
    );
} 

    // ========================================
// ⑫ 비용 협의
// ========================================
function showAgreement() {
    const familyData =
        getStorage(STORAGE_FAMILY);

    if (!agreementSection) {
        return;
    }

    agreementSection.style.display =
        "block";

    const agreementInfo =
        agreementSection.querySelector(
            ".agreement-info"
        );

    if (agreementInfo) {
        agreementInfo.innerHTML
 = `
            <p>
                📌 견적 방식 :
                <strong>
                    ${
                        familyData.quoteMethod ||
                        "확인 중"
                    }
                </strong>
            </p>

            <p>
                💰 견적 금액 :
                <strong>
                    ${
                        familyData.quoteAmount ||
                        "견적 확인 전"
                    }
                </strong>
            </p>

            <p>
                💬 협의 내용 :
                확인 후 표시
            </p>

            <p>
                🤝 협의 상태 :
                <strong>
                    협의 중
                </strong>
            </p>
        `;
    }

    agreementSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


    // ========================================
    // 비용 협의 열기
    // ========================================

    if (negotiateButton) {

        negotiateButton.addEventListener(
            "click",
            () => {

                if (!negotiationArea) {
                    return;
                }


                negotiationArea.style.display =
                    "block";


                negotiationArea.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        );
    }


    // ========================================
    // ⑫ 비용 합의 완료
    // ========================================

    if (agreementCompleteButton) {

        agreementCompleteButton.addEventListener(
            "click",
            () => {

                const quoteInput =
                    document.getElementById(
                        "quoteInput"
                    );

                const negotiatedAmount =
                    document.getElementById(
                        "negotiatedAmount"
                    );

                const negotiationNote =
                    document.getElementById(
                        "negotiationNote"
                    );


                if (
                    !negotiatedAmount ||
                    !negotiatedAmount.value.trim()
                ) {

                    alert(
                        "🤝 협의 금액을 입력해주세요."
                    );

                    return;
                }


                const agreementData = {

                    quote:
                        quoteInput
                            ? quoteInput.value.trim()
                            : "",

                    negotiatedAmount:
                        negotiatedAmount.value.trim(),

                    note:
                        negotiationNote
                            ? negotiationNote.value.trim()
                            : "",

                    status:
                        "비용 합의 완료",

                    completedAt:
                        new Date().toISOString()
                };


                setStorage(
                    STORAGE_AGREEMENT,
                    agreementData
                );


                currentStep = 3;

                updateStatus();


                if (agreementSection) {

                    agreementSection.style.display =
                        "block";
                }


                if (progressSection) {

                    progressSection.style.display =
                        "block";


                    const familyData =
                        getStorage(
                            STORAGE_FAMILY
                        );


                    const processInfo =
                        progressSection.querySelector(
                            ".process-info"
                        );


                    if (processInfo) {

                        processInfo.innerHTML = `

                            <p>
                                📌 진행 상태 :
                                <strong>
                                    진행 중
                                </strong>
                            </p>

                            <p>
                                👨‍👩‍👧 담당 가족 :
                                <strong>
                                    ${
                                        familyData.manager ||
                                        "확인 중"
                                    }
                                </strong>
                            </p>

                            <p>
                                📌 견적 방식 :
                                <strong>
                                    ${
                                        familyData.quoteMethod ||
                                        "확인 중"
                                    }
                                </strong>
                            </p>

                            <p>
                                📅 진행 일정 :
                                <strong>
                                    ${
                                        familyData.schedule ||
                                        "협의 중"
                                    }
                                </strong>
                            </p>

                            <p>
                                💰 합의 금액 :
                                <strong>
                                    ${
                                        agreementData.negotiatedAmount

                                    }
                                </strong>
                            </p>
                        `;
                    }


                    progressSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        );
    }


    // ========================================
    // ⑬ 진행 완료 → ⑭ 완료
    // ========================================

    if (processCompleteButton) {

        processCompleteButton.addEventListener(
            "click",
            () => {

                currentStep = 4;

                updateStatus();


                if (progressSection) {

                    progressSection.style.display =
                        "block";
                }


                if (completeSection) {

                    completeSection.style.display =
                        "block";


                    const completeInfo =
                        completeSection.querySelector(
                            ".complete-info"
                        );


                    if (completeInfo) {

                        const agreementData =
                            getStorage(
                                STORAGE_AGREEMENT
                            );


                        completeInfo.innerHTML = `

                            <p>
                                ✅ 진행이 완료되었습니다.
                            </p>

                            <p>
                                💰 합의 금액 :
                                <strong>
                                    ${
                                        agreementData.negotiatedAmount ||
                                        "확인 중"
                                    }
                                </strong>
                            </p>

                            <p>
                                📅 완료일 :
                                <strong>
                                    ${
                                        new Date().toLocaleDateString(
                                            "ko-KR"
                                        )
                                    }
                                </strong>
                            </p>
                        `;
                    }


                    completeSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        );
    }


    // ========================================
    // 다음 단계 버튼
    // ========================================

    if (nextStatusButton) {

        nextStatusButton.addEventListener(
            "click",
            () => {

                // 접수 → 담당 가족 확인
                if (currentStep === 0) {

                    currentStep = 1;

                    updateStatus();

                    showFamilyMatch();

                    createQuoteMethodBox();

                    return;
                }


                // 담당 가족 → 비용 협의
            if (currentStep === 1) {
            if (!selectedQuoteMethod) {
               alert(
                    "📌 견적 방식을 선택해주세요."
                );
                return;
            }

            // 견적 방식이 선택되었으면 담당 가족 연결 단계로 진행
            if (familyConnectButton) {
                familyConnectButton.click();
            }

             return;
            }


                // 비용 협의 중
                if (currentStep === 2) {

                    alert(
                        "💰 비용 협의를 완료한 후\n「비용 합의 완료」 버튼을 눌러주세요."
                    );

                    return;
                }


                // 진행 중
                if (currentStep === 3) {

                    alert(
                        "🚚 진행을 완료한 후\n「진행 완료」 버튼을 눌러주세요."
                    );

                    return;
                }
            }
        );
    }


    // ========================================
    // 저장된 데이터 복원
    // ========================================

    const savedFamilyData =
        getStorage(STORAGE_FAMILY);

    if (savedFamilyData.quoteMethod) {

        selectedQuoteMethod =
            savedFamilyData.quoteMethod;
    }


    // ========================================
    // 페이지 새로고침 시 기존 상태 복원
    // ========================================

    const savedAgreementData =
        getStorage(STORAGE_AGREEMENT);

    const savedRequest =
        getStorage(STORAGE_REQUEST);

if (savedAgreementData.status === "비용 합의 완료") {
    currentStep = 3;
    updateStatus();

    if (progressSection) {
        progressSection.style.display = "block";
    }

    if (agreementSection) {
        agreementSection.style.display = "block";
    }
}

   else if (
    savedFamilyData.status === "담당 가족 연결 완료"
) {
    currentStep = 1;
    updateStatus();
    showFamilyMatch();
    createQuoteMethodBox();

    if (familyConnectButton) {
        familyConnectButton.textContent = "✅ 연결 완료";
        familyConnectButton.disabled = true;
    }
}

       else if (
        savedRequest.status === "접수"
    ) {

        currentStep = 0;

        updateStatus();
    }


    // ========================================
    // 사진 미리보기
    // ========================================

    const photoInput =
        document.getElementById("photoInput");

    const previewArea =
        document.getElementById("previewArea");

    const imageModal =
        document.getElementById("imageModal");

    const modalImage =
        imageModal?.querySelector("img");

    const closeModal =
        document.getElementById("closeModal");

    const previousImage =
        document.getElementById("previousImage");

    const nextImage =
        document.getElementById("nextImage");


    let previewImages = [];
    let currentImageIndex = 0;


    function openImage(index) {

        if (
            !imageModal ||
            !modalImage ||
            !previewImages[index]
        ) {
            return;
        }


        currentImageIndex =
            index;

        modalImage.src =
            previewImages[index];

        imageModal.style.display =
            "flex";
    }


    if (photoInput && previewArea) {

        photoInput.addEventListener(
            "change",
            event => {

                const files =
                    Array.from(
                        event.target.files || []
                    );


                files.forEach(file => {

                    if (!file.type.startsWith("image/")) {
                        return;
                    }


                    const reader =
                        new FileReader();


                    reader.onload = e => {

                        const src =
                            e.target.result;

                        previewImages.push(src);


                        const photoBox =
                            document.createElement("div");

                        photoBox.className =
                            "photo-box";


                        const img =
                            document.createElement("img");

                        img.src = src;

                        img.alt =
                            "첨부 사진";


                        const deleteButton =
                            document.createElement("button");

                        deleteButton.type =
                            "button";

                        deleteButton.textContent =
                            "삭제";


                        const imageIndex =
                            previewImages.length - 1;


                        img.addEventListener(
                            "click",
                            () => {
                                openImage(imageIndex);
                            }
                        );


                        deleteButton.addEventListener(
                            "click",
                            () => {

                                const index =
                                    previewImages.indexOf(src);

                                if (index > -1) {

                                    previewImages.splice(
                                        index,
                                        1
                                    );
                                }

                                photoBox.remove();
                            }
                        );


                        photoBox.appendChild(img);

                        photoBox.appendChild(
                            deleteButton
                        );

                        previewArea.appendChild(
                            photoBox
                        );
                    };


                    reader.readAsDataURL(file);
                });


                photoInput.value = "";
            }
        );
    }


    if (closeModal) {

        closeModal.addEventListener(
            "click",
            () => {

                if (imageModal) {
                    imageModal.style.display = "none";
                }
            }
        );
    }


    if (previousImage) {

        previousImage.addEventListener(
            "click",
            () => {

                if (!previewImages.length) {
                    return;
                }

                currentImageIndex =
                    (
                        currentImageIndex -
                        1 +
                        previewImages.length
                    ) %
                    previewImages.length;

                if (modalImage) {
                    modalImage.src =
                        previewImages[currentImageIndex];
                }
            }
        );
    }


    if (nextImage) {

        nextImage.addEventListener(
            "click",
            () => {

                if (!previewImages.length) {
                    return;
                }

                currentImageIndex =
                    (
                        currentImageIndex +
                        1
                    ) %
                    previewImages.length;

                if (modalImage) {
                    modalImage.src =
                        previewImages[currentImageIndex];
                }
            }
        );
    }


    if (imageModal) {

        imageModal.addEventListener(
            "click",
            event => {

                if (event.target === imageModal) {

                    imageModal.style.display =
                        "none";
                }
            }
        );
    }


    // ========================================
    // ESC로 사진 닫기
    // ========================================

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                imageModal
            ) {

                imageModal.style.display =
                    "none";
            }
        }
    );


// ========================================
// 네비게이션 active
// ========================================

const navLinks =
    document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        }
    );
});

    // ========================================
    // 초기 상태 표시
    // ========================================

    updateStatus();

});