(() => {
  const body = document.body;
  const page = body ? body.dataset.page : "";

  const toastContainer = document.createElement("div");
  toastContainer.className = "toast-container";
  document.body.appendChild(toastContainer);

  const showToast = (message, tone = "info") => {
    const toast = document.createElement("div");
    toast.className = `toast ${tone === "success" ? "toast-success" : ""} ${
      tone === "danger" ? "toast-danger" : ""
    }`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  };

  const DEFAULT_DB = {
    users: [
      {
        id: "u_demo",
        email: "demo@autocheck.ai",
        password: "123",
        name: "Usuario Demo"
      }
    ],
    settings: {
      units: {
        pressure: "PSI",
        power: "KW",
        torque: "NM",
        distance: "KM"
      },
      currency: "EUR",
      maintenanceAlerts: true,
      itvReminders: true,
      captureMode: "deep",
      biometric: true,
      localProcessing: false
    },
    cars: [
      {
        id: "tesla3",
        model: "Tesla Model 3",
        trim: "Dual Motor Performance",
        vin: "7E5LA-M3",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuCS95VGXk3a9HfU5cuZ53ijzA87ZpBMg3p2l6RFTPa546s___K-LwPf2cq0nmNGaSHG9KJyKEsZiVLw1qjk-4wby1iCcVsNIrDAAA_sV6oFOcplf6n7loYn2YHB4KUEQg0DgsO5uTQBu1N7e3e6EbDBKDQX4adY-V3dEXQcB0dNJ7AC7mZlIPvo5hZ7ZCv2jgSthp6lN174UwSM-eCLLUi360gddJPy6fUYJllZTQJSTWdG4Mi-SdV_E0r8usAkGCIYQJUHpSitVILa",
        healthScore: 92,
        statusLabel: "Optimo",
        statusLevel: "good",
        reportUrl: "informe_tesla3.html",
        isActive: true,
        reportGenerated: true,
        metrics: {
          batteryPct: 84,
          rangeKm: 412,
          sensors: "Active"
        },
        report: {
          statusLabel: "Optimo",
          marketValue: 18500,
          marketDelta: 1200,
          tirePressureBar: 2.2,
          batteryPct: 94,
          lightsStatus: "Pass",
          exteriorIssue: "Desperfecto estetico en paragolpes delantero",
          exteriorCost: "€250 - €400"
        }
      },
      {
        id: "rav4",
        model: "Toyota RAV4",
        trim: "Hybrid Limited AWD",
        vin: "RAV-HYBRD",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBtTWOjOejXP5mnHx_lzLmx8VvJGJvfl5YcBUh16zwZQ-Vv6_NnFH7QAza6236EKW6agQ0XpWkc-aTmwoJ5IiCFNSznV-nogpHWWmSaqe5UyikGmWDb325qyTSQdvjU9yCmxPE7ew1z50YfJxu--6hqVESk77EGSKVF88R-7rZUvXbAUD0qGSU_r8uiwm4DCKmSy6Vuqnezxxly1zb-G3XNKTdCfIt8aUGI2Cj6xO-qf-_P9mpapRz4Fi6mmikEcF-Bc3wS63z0NOR_",
        healthScore: 74,
        statusLabel: "Atencion",
        statusLevel: "warning",
        reportUrl: "informe_rav4.html",
        isActive: false,
        reportGenerated: false,
        metrics: {
          oilLifePct: 40,
          tirePressureBar: 1.9,
          rangeKm: 560,
          sensors: "Active"
        },
        report: {
          statusLabel: "Atencion",
          marketValue: 24500,
          marketDelta: 800,
          tirePressureBar: 1.9,
          batteryPct: 88,
          lightsStatus: "Pass",
          exteriorIssue: "Desgaste avanzado en neumaticos delanteros",
          exteriorCost: "€150 - €300"
        }
      },
      {
        id: "m4",
        model: "BMW M4",
        trim: "Competition",
        vin: "M4-COMPETITION",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDXvWgVM0pHZSHzZiP8-H_N8TuNU-zLDDsaWyt-1IvY4EcaX4Cb21GRXofvfsQOtRDgsMsbM5A-Iz9pI0DUzh3n65sB-TrrzswD4ObZZ6gY9Re3W8NJL6KRHl9RwiVNr5yJHw7rOZ9sXUBWnzo9gubvrCDX5F3jrkZ9tvlQteEThlkBFdYJdhjHpCOjurmhYf0XK_5TOgJpS24Bq7hF4wst9EwiT2bPx2nrwcFsG7g7TJDhkCVm7PuOtnedtUQDw9egy_GRyfXg6iUn",
        healthScore: 32,
        statusLabel: "Critico",
        statusLevel: "critical",
        reportUrl: "informe_m4.html",
        isActive: false,
        reportGenerated: false,
        metrics: {
          tirePressureBar: 2.2,
          rangeKm: 420,
          sensors: "Active"
        },
        report: {
          statusLabel: "Critico",
          marketValue: 52000,
          marketDelta: 1200,
          tirePressureBar: 2.2,
          itvDays: 15,
          brakePadsStatus: "Reemplazar",
          exteriorIssue: "Fallo de encendido en cilindro 3",
          exteriorCost: "€400 - €700"
        }
      },
      {
        id: "q7",
        model: "Audi Q7",
        trim: "Premium quattro",
        vin: "Q7-PREM",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuCQMAIbVneJsUxD_Qn6dTfBR0D1AciRMNwmr_uw-4s_S9FchmbxB5BjHDtWo2eGjl5ZZz-f93y0MREBIuyhiuWhw44bbqmUFhdTQqcuSwFwaxmsXJJIvA0nSksivRlJy_LnmdrlCdUcx30RpGDLc1sfhQgRtXmPwvIImPKswajWmiyR1IaynOEVY79z4J58a3vpsBWMq56N3-p8RtCt3RkLVDW9IPfBK9OA6YT_mPC11T0eQZxD51i8g1VoozSiWipd36yc7_EHgEDx",
        healthScore: 42,
        statusLabel: "Atencion",
        statusLevel: "warning",
        reportUrl: "informe_q7.html",
        isActive: false,
        reportGenerated: false,
        metrics: {
          fuelPct: 65,
          nextServiceDays: 12,
          rangeKm: 680,
          sensors: "Active"
        },
        report: {
          statusLabel: "Atencion",
          marketValue: 42000,
          marketDelta: 0,
          nextServiceDays: 12,
          fuelPct: 65,
          exteriorIssue: "Estado exterior impecable",
          exteriorCost: "€0"
        }
      }
    ],
    history: [
      {
        model: "Tesla Model 3",
        score: "92%",
        url: "informe_tesla3.html?car=tesla3",
        date: "Hoy"
      }
    ]
  };

  const FX_EUR_TO_USD = 1.1;

  const buildReportLink = (car) => {
    if (!car.reportUrl) {
      return "informe_tesla3.html";
    }
    if (car.reportUrl.includes("?car=")) {
      return car.reportUrl;
    }
    return `${car.reportUrl}?car=${car.id}`;
  };

  const normalizeDb = (db) => {
    if (!db.settings) {
      db.settings = { ...DEFAULT_DB.settings };
    }
    if (!db.settings.units) {
      db.settings.units = { ...DEFAULT_DB.settings.units };
    }
    if (!db.settings.currency) {
      db.settings.currency = DEFAULT_DB.settings.currency;
    }
    if (typeof db.settings.maintenanceAlerts !== "boolean") {
      db.settings.maintenanceAlerts = DEFAULT_DB.settings.maintenanceAlerts;
    }
    if (typeof db.settings.itvReminders !== "boolean") {
      db.settings.itvReminders = DEFAULT_DB.settings.itvReminders;
    }
    if (!Array.isArray(db.history)) {
      db.history = [];
    }
    if (!Array.isArray(db.cars)) {
      db.cars = [...DEFAULT_DB.cars];
    }
    if (!db.cars.some((car) => typeof car.isActive === "boolean")) {
      db.cars.forEach((car, index) => {
        car.isActive = index === 0;
        car.reportGenerated = car.reportGenerated || index === 0;
      });
    }
    if (!db.history.length && db.cars.length) {
      const first = db.cars[0];
      db.history = [
        {
          model: first.model,
          score: `${first.healthScore || "--"}%`,
          url: buildReportLink(first),
          date: "Hoy"
        }
      ];
    }
  };

  const dbState = { value: null };

  const loadDb = async () => {
    const stored = localStorage.getItem("autocheck_db");
    if (stored) {
      try {
        dbState.value = JSON.parse(stored);
        normalizeDb(dbState.value);
        localStorage.setItem("autocheck_db", JSON.stringify(dbState.value));
        return;
      } catch (error) {
        localStorage.removeItem("autocheck_db");
      }
    }
    try {
      const response = await fetch("db.json", { cache: "no-store" });
      if (response.ok) {
        const data = await response.json();
        dbState.value = data;
        normalizeDb(dbState.value);
        localStorage.setItem("autocheck_db", JSON.stringify(data));
        return;
      }
    } catch (error) {
      // fallback below
    }
    dbState.value = { ...DEFAULT_DB, cars: [...DEFAULT_DB.cars] };
    localStorage.setItem("autocheck_db", JSON.stringify(dbState.value));
  };

  const getDb = () => dbState.value || DEFAULT_DB;
  const getActiveCars = () => {
    const db = getDb();
    return (db.cars || []).filter((car) => car.isActive);
  };

  const getInactiveCars = () => {
    const db = getDb();
    return (db.cars || []).filter((car) => !car.isActive);
  };

  const getReportLink = (car) => buildReportLink(car);

  const getNextReportCar = () => {
    const inactive = getInactiveCars();
    if (inactive.length) {
      return inactive[0];
    }
    const active = getActiveCars();
    return active[Math.floor(Math.random() * active.length)];
  };

  const saveDb = () => {
    if (dbState.value) {
      localStorage.setItem("autocheck_db", JSON.stringify(dbState.value));
    }
  };

  const setActiveNav = () => {
    const navItems = document.querySelectorAll("[data-nav]");
    const resolvedPage = page === "report" ? "analysis" : page === "history" ? "dashboard" : page;
    navItems.forEach((item) => {
      if (item.dataset.nav === resolvedPage) {
        item.classList.add("is-active");
      }
    });
  };

  const updateHistory = (entry) => {
    const db = getDb();
    if (!Array.isArray(db.history)) {
      db.history = [];
    }
    db.history.unshift(entry);
    db.history = db.history.slice(0, 12);
    saveDb();
  };

  const renderHistory = () => {
    const list = document.getElementById("history-list");
    if (!list) {
      return;
    }
    const db = getDb();
    const items = Array.isArray(db.history) ? db.history : [];
    if (!items.length) {
      list.innerHTML = "<div class=\"empty-state\">Sin informes todavia. Inicia un escaneo para generar el primero.</div>";
      return;
    }
    list.innerHTML = items
      .map(
        (item) => `
        <a class="bg-surface-container border border-white/10 rounded-xl p-4 flex items-center justify-between gap-4 hover:border-primary-container/40 transition-colors" href="${item.url}">
          <div>
            <p class="text-on-surface font-semibold">${item.model}</p>
            <p class="text-[12px] text-on-surface-variant uppercase tracking-widest">${item.date}</p>
          </div>
          <span class="text-primary-container font-bold">${item.score}</span>
        </a>
      `
      )
      .join("");
  };

  const captureState = {
    visual: false,
    audio: false,
    doc: false
  };

  const updateCaptureProgress = () => {
    const steps = document.querySelectorAll("[data-capture-step]");
    const count = Object.values(captureState).filter(Boolean).length;
    const label = document.getElementById("capture-progress-label");
    if (label) {
      label.textContent = `${count}/3 capturas`;
    }
    steps.forEach((step, index) => {
      if (index < count) {
        step.classList.add("is-active");
      } else {
        step.classList.remove("is-active");
      }
    });
    const analyzeBtn = document.getElementById("run-analysis");
    if (analyzeBtn) {
      analyzeBtn.disabled = count < 3;
      analyzeBtn.classList.toggle("opacity-50", count < 3);
    }
  };

  const handleVisualInput = () => {
    const input = document.getElementById("visual-input");
    const preview = document.getElementById("visual-preview");
    if (!input || !preview) {
      return;
    }
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) {
        return;
      }
      const url = URL.createObjectURL(file);
      preview.innerHTML = file.type.startsWith("video/")
        ? `<video src="${url}" controls playsinline></video>`
        : `<img src="${url}" alt="Vista previa de captura" />`;
      captureState.visual = true;
      updateCaptureProgress();
    });
  };

  const handleDocInput = () => {
    const input = document.getElementById("doc-input");
    const preview = document.getElementById("doc-preview");
    if (!input || !preview) {
      return;
    }
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) {
        return;
      }
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        preview.innerHTML = `<img src="${url}" alt="Documento" />`;
      } else {
        preview.textContent = file.name;
      }
      captureState.doc = true;
      updateCaptureProgress();
    });
  };

  const handleAudioCapture = () => {
    const audioBtn = document.getElementById("audio-record");
    const audioStatus = document.getElementById("audio-status");
    if (!audioBtn) {
      return;
    }
    audioBtn.addEventListener("click", async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast("Microfono no disponible en este dispositivo.", "danger");
        return;
      }
      audioBtn.disabled = true;
      audioBtn.textContent = "Grabando...";
      if (audioStatus) {
        audioStatus.textContent = "Capturando sonido motor";
      }
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (error) {
        showToast("No se pudo acceder al microfono.", "danger");
        audioBtn.disabled = false;
        audioBtn.textContent = "Grabar sonido motor";
        if (audioStatus) {
          audioStatus.textContent = "Sin captura";
        }
        return;
      }

      let recorder;
      if (window.MediaRecorder) {
        try {
          recorder = new MediaRecorder(stream);
          recorder.start();
        } catch (error) {
          recorder = null;
        }
      }

      setTimeout(() => {
        if (recorder && recorder.state !== "inactive") {
          recorder.stop();
        }
        stream.getTracks().forEach((track) => track.stop());
        captureState.audio = true;
        updateCaptureProgress();
        audioBtn.disabled = false;
        audioBtn.textContent = "Repetir sonido motor";
        if (audioStatus) {
          audioStatus.textContent = "Sonido motor registrado";
        }
        showToast("Audio capturado correctamente.", "success");
      }, 3000);
    });
  };

  const handleEngineVideoInput = () => {
    const input = document.getElementById("engine-video-input");
    const preview = document.getElementById("engine-video-preview");
    const audioStatus = document.getElementById("audio-status");
    if (!input || !preview) {
      return;
    }
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) {
        return;
      }
      const url = URL.createObjectURL(file);
      preview.innerHTML = `<video src="${url}" controls playsinline></video>`;
      captureState.audio = true;
      updateCaptureProgress();
      if (audioStatus) {
        audioStatus.textContent = "Video motor registrado";
      }
      showToast("Video motor capturado.", "success");
    });
  };

  const handleAnalysisFlow = () => {
    const overlay = document.getElementById("analysis-overlay");
    const phaseText = document.getElementById("analysis-phase");
    const bar = document.querySelector("#analysis-bar span");
    const runBtn = document.getElementById("run-analysis");
    if (!overlay || !phaseText || !bar || !runBtn) {
      return;
    }
    const phases = [
      "Analizando carroceria...",
      "Detectando desperfectos...",
      "Consultando precios de mercado...",
      "Generando informe..."
    ];
    const reportTargets = () =>
      getActiveCars().map((car) => ({
        model: car.model,
        score: `${car.healthScore}%`,
        url: car.reportUrl
      }));

    runBtn.addEventListener("click", () => {
      if (runBtn.disabled) {
        showToast("Completa las 3 capturas antes de analizar.", "danger");
        return;
      }
      overlay.classList.add("is-open");
      let index = 0;
      bar.style.width = "0%";
      const step = () => {
        phaseText.textContent = phases[index];
        bar.style.width = `${(index + 1) * 25}%`;
        index += 1;
        if (index < phases.length) {
          setTimeout(step, 900);
        } else {
          const db = getDb();
          const car = getNextReportCar();
          if (!car) {
            showToast("No hay vehiculos disponibles para informe.", "danger");
            overlay.classList.remove("is-open");
            return;
          }
          if (!car.isActive) {
            car.isActive = true;
          }
          const score = car.healthScore || Math.floor(60 + Math.random() * 35);
          car.healthScore = score;
          car.statusLevel = car.statusLevel === "new" ? "warning" : car.statusLevel;
          car.statusLabel = car.statusLevel === "warning" ? "Atencion" : car.statusLabel;
          if (!car.report || !car.report.marketValue) {
            car.report = {
              statusLabel: car.statusLabel,
              marketValue: Math.floor(12000 + Math.random() * 22000),
              marketDelta: Math.floor(200 + Math.random() * 900),
              tirePressureBar: 2.1,
              batteryPct: Math.floor(70 + Math.random() * 25),
              exteriorIssue: "Informe generado para nuevo vehiculo",
              exteriorCost: "€200 - €400"
            };
          }
          car.reportGenerated = true;
          saveDb();
          const result = {
            model: car.model,
            score: `${score}%`,
            url: getReportLink(car)
          };
          const date = new Date().toLocaleString("es-ES", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
          });
          updateHistory({ model: result.model, score: result.score, url: result.url, date });
          setTimeout(() => {
            window.location.href = result.url;
          }, 900);
        }
      };
      setTimeout(step, 400);
    });
  };

  const handleCameraModal = () => {
    const openBtn = document.getElementById("open-camera");
    const modal = document.getElementById("camera-modal");
    const closeBtn = document.getElementById("close-camera");
    const video = document.getElementById("camera-stream");
    const captureBtn = document.getElementById("capture-frame");
    const preview = document.getElementById("visual-preview");
    let stream;

    if (!openBtn || !modal || !closeBtn || !video || !captureBtn || !preview) {
      return;
    }

    const stopStream = () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        stream = null;
      }
      video.srcObject = null;
    };

    openBtn.addEventListener("click", async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast("Camara no disponible en este dispositivo.", "danger");
        return;
      }
      modal.classList.add("is-open");
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        video.srcObject = stream;
      } catch (error) {
        showToast("No se pudo abrir la camara.", "danger");
        modal.classList.remove("is-open");
      }
    });

    closeBtn.addEventListener("click", () => {
      modal.classList.remove("is-open");
      stopStream();
    });

    captureBtn.addEventListener("click", () => {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 360;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      preview.innerHTML = `<img src="${canvas.toDataURL("image/png")}" alt="Captura de camara" />`;
      captureState.visual = true;
      updateCaptureProgress();
      modal.classList.remove("is-open");
      stopStream();
      showToast("Captura guardada.", "success");
    });
  };

  const handleAuthForms = () => {
    const loginForm = document.querySelector("[data-form='login']");
    const loginError = document.getElementById("login-error");

    if (loginForm) {
      loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = loginForm.querySelector("input[name='email']").value.trim();
        const password = loginForm.querySelector("input[name='password']").value.trim();
        const db = getDb();
        const user = (db.users || []).find(
          (item) => item.email.toLowerCase() === email.toLowerCase()
        );

        if (!user || password !== "123") {
          if (loginError) {
            loginError.textContent = "usuario no registrado";
          }
          showToast("usuario no registrado", "danger");
          return;
        }

        if (loginError) {
          loginError.textContent = "";
        }
        localStorage.setItem(
          "autocheck_user",
          JSON.stringify({ id: user.id, email: user.email })
        );
        window.location.href = "dashboard.html";
      });
    }
  };

  const handleActionButtons = () => {
    document.querySelectorAll("[data-action]").forEach((element) => {
      element.addEventListener("click", (event) => {
        const action = element.dataset.action;
        if (action === "toast-download") {
          event.preventDefault();
          if (page === "report" && currentReportCar) {
            downloadReportTxt(currentReportCar);
            showToast("Informe TXT descargado.", "success");
            return;
          }
          showToast("Informe preparado para descarga.", "success");
        }
        if (action === "schedule") {
          event.preventDefault();
          showToast("Solicitud enviada a taller cercano.", "success");
        }
        if (action === "support") {
          showToast("Abriendo soporte...", "info");
        }
        if (action === "profile-edit") {
          const modal = document.getElementById("profile-modal");
          if (modal) {
            modal.classList.add("is-open");
          }
        }
        if (action === "logout") {
          localStorage.removeItem("autocheck_user");
          window.location.href = "login.html";
        }
      });
    });
  };

  const handleSettingButtons = () => {
    document.querySelectorAll("[data-setting]").forEach((button) => {
      button.addEventListener("click", () => {
        const setting = button.dataset.setting;
        const value = button.dataset.settingValue;
        if (!setting || typeof value === "undefined") {
          return;
        }
        const db = getDb();
        db.settings[setting] = value === "true";
        saveDb();
        applySettingButtons();
        showToast("Preferencia actualizada.", "success");
      });
    });
  };

  const handleUnitButtons = () => {
    const unitButtons = document.querySelectorAll("[data-unit-group]");
    unitButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const group = button.dataset.unitGroup;
        const value = button.dataset.unitValue;
        if (!group || !value) {
          return;
        }
        const db = getDb();
        db.settings.units[group] = value;
        saveDb();
        applyUnitButtons();
        applyUnits();
      });
    });
  };

  const handleCurrencyButtons = () => {
    document.querySelectorAll("[data-currency]").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.currency;
        if (!value) {
          return;
        }
        const db = getDb();
        db.settings.currency = value;
        saveDb();
        applyCurrencyButtons();
        renderReport();
      });
    });
  };

  const handleGarageModal = () => {
    const openBtn = document.getElementById("open-garage-modal");
    const modal = document.getElementById("garage-modal");
    const closeBtn = document.getElementById("close-garage-modal");
    const form = document.getElementById("garage-form");
    const list = document.getElementById("garage-list");

    if (!openBtn || !modal || !closeBtn || !form || !list) {
      return;
    }

    openBtn.addEventListener("click", () => {
      modal.classList.add("is-open");
    });

    closeBtn.addEventListener("click", () => {
      modal.classList.remove("is-open");
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const model = form.querySelector("input[name='model']").value.trim();
      const vin = form.querySelector("input[name='vin']").value.trim();
      if (!model || !vin) {
        showToast("Completa modelo y VIN.", "danger");
        return;
      }
      const db = getDb();
      const id = `custom-${Date.now()}`;
      db.cars.unshift({
        id,
        model,
        trim: "Vehiculo agregado",
        vin,
        image: "",
        healthScore: 0,
        statusLabel: "Nuevo",
        statusLevel: "new",
        reportUrl: "informe_tesla3.html",
        isActive: false,
        reportGenerated: false,
        metrics: { batteryPct: 0, rangeKm: 0, sensors: "Inactivo" },
        report: {}
      });
      saveDb();
      renderGarageList();
      renderSettingsGarageList();
      modal.classList.remove("is-open");
      form.reset();
      showToast("Vehiculo agregado al garaje.", "success");
    });
  };

  const handleProfileModal = () => {
    const modal = document.getElementById("profile-modal");
    const closeBtn = document.getElementById("close-profile-modal");
    const form = document.getElementById("profile-form");
    if (!modal || !form || !closeBtn) {
      return;
    }
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("is-open");
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.querySelector("input[name='name']").value.trim();
      if (!name) {
        showToast("Ingresa un nombre valido.", "danger");
        return;
      }
      const db = getDb();
      if (db.users && db.users[0]) {
        db.users[0].name = name;
        saveDb();
      }
      renderUserInfo();
      modal.classList.remove("is-open");
      showToast("Perfil actualizado.", "success");
    });
  };

  const formatNumber = (value, decimals = 0) =>
    Number(value).toLocaleString("es-ES", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });

  const formatCurrencyValue = (value) => {
    const db = getDb();
    const currency = db.settings.currency || "EUR";
    const normalized = currency === "USD" ? value * FX_EUR_TO_USD : value;
    const symbol = currency === "USD" ? "$" : "€";
    return `${symbol}${formatNumber(normalized, 0)}`;
  };

  const formatCurrencyDelta = (value) => {
    const prefix = value >= 0 ? "+" : "";
    return `${prefix}${formatCurrencyValue(value)}`;
  };
  const buildReportText = (car) => {
    const db = getDb();
    const units = db.settings.units;
    const report = car.report || {};
    const now = new Date().toLocaleString("es-ES");
    const tire = typeof report.tirePressureBar === "number"
      ? formatUnitValue("pressure", report.tirePressureBar, units)
      : { value: "--", label: "" };
    const projections = Array.from(document.querySelectorAll("[data-cost-min]"))
      .map((element) => {
        const min = Number(element.dataset.costMin);
        const max = Number(element.dataset.costMax);
        if (Number.isNaN(min) || Number.isNaN(max)) {
          return null;
        }
        if (min === max) {
          return formatCurrencyValue(min);
        }
        return `${formatCurrencyValue(min)} - ${formatCurrencyValue(max)}`;
      })
      .filter(Boolean);

    const lines = [
      "Informe Auto Check AI",
      `Fecha: ${now}`,
      "",
      `Modelo: ${car.model}`,
      `Version: ${car.trim || ""}`,
      `VIN: ${car.vin || "--"}`,
      `Score: ${car.healthScore || "--"}%`,
      `Estado: ${report.statusLabel || car.statusLabel || "--"}`,
      "",
      `Valor de mercado: ${typeof report.marketValue === "number" ? formatCurrencyValue(report.marketValue) : "--"}`,
      `Delta mercado: ${typeof report.marketDelta === "number" ? formatCurrencyDelta(report.marketDelta) : "--"}`,
      `Presion neumaticos: ${tire.value !== "--" ? `${tire.value} ${tire.label}`.trim() : "--"}`,
      `Salud bateria: ${typeof report.batteryPct === "number" ? `${report.batteryPct}%` : "--"}`,
      "",
      "Proyecciones:"
    ];
    if (projections.length) {
      projections.forEach((item) => lines.push(`- ${item}`));
    } else {
      lines.push("- --");
    }
    return lines.join("\n");
  };

  const downloadReportTxt = (car) => {
    const text = buildReportText(car);
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `informe-${car.id || "vehiculo"}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 0);
  };

  const applyProjectionCosts = () => {
    document.querySelectorAll("[data-cost-min]").forEach((element) => {
      const min = Number(element.dataset.costMin);
      const max = Number(element.dataset.costMax);
      if (Number.isNaN(min) || Number.isNaN(max)) {
        return;
      }
      if (min === max) {
        element.textContent = formatCurrencyValue(min);
        return;
      }
      element.textContent = `${formatCurrencyValue(min)} - ${formatCurrencyValue(max)}`;
    });
  };

  const formatUnitValue = (unitType, baseValue, units) => {
    if (Number.isNaN(baseValue)) {
      return { value: "--", label: "" };
    }
    if (unitType === "pressure") {
      if (units.pressure === "BAR") {
        return { value: formatNumber(baseValue, 1), label: "bar" };
      }
      const psi = baseValue * 14.5038;
      return { value: formatNumber(psi, 0), label: "PSI" };
    }
    if (unitType === "distance") {
      if (units.distance === "MI") {
        const miles = baseValue * 0.621371;
        return { value: formatNumber(miles, 0), label: "mi" };
      }
      return { value: formatNumber(baseValue, 0), label: "km" };
    }
    if (unitType === "power") {
      if (units.power === "HP") {
        const hp = baseValue * 1.34102;
        return { value: formatNumber(hp, 0), label: "hp" };
      }
      if (units.power === "CV") {
        const cv = baseValue * 1.35962;
        return { value: formatNumber(cv, 0), label: "cv" };
      }
      return { value: formatNumber(baseValue, 0), label: "kW" };
    }
    if (unitType === "torque") {
      if (units.torque === "LBFT") {
        const lbft = baseValue * 0.737562;
        return { value: formatNumber(lbft, 0), label: "lb-ft" };
      }
      return { value: formatNumber(baseValue, 0), label: "Nm" };
    }
    return { value: baseValue, label: "" };
  };

  const applyUnits = () => {
    const db = getDb();
    const units = db.settings.units;
    document.querySelectorAll("[data-unit]").forEach((element) => {
      const unitType = element.dataset.unit;
      const baseValue = Number(element.dataset.value);
      if (!unitType || Number.isNaN(baseValue)) {
        return;
      }
      const { value, label } = formatUnitValue(unitType, baseValue, units);
      element.textContent = `${value} ${label}`.trim();
    });
  };

  const applyUnitButtons = () => {
    const db = getDb();
    const units = db.settings.units;
    document.querySelectorAll("[data-unit-group]").forEach((button) => {
      const group = button.dataset.unitGroup;
      const value = button.dataset.unitValue;
      if (!group || !value) {
        return;
      }
      if (units[group] === value) {
        button.classList.add("bg-primary-container", "text-surface-container-lowest");
        button.classList.remove("text-outline");
      } else {
        button.classList.remove("bg-primary-container", "text-surface-container-lowest");
        button.classList.add("text-outline");
      }
    });
  };

  const applySettingButtons = () => {
    const db = getDb();
    document.querySelectorAll("[data-setting]").forEach((button) => {
      const setting = button.dataset.setting;
      const value = button.dataset.settingValue === "true";
      if (!setting) {
        return;
      }
      if (db.settings[setting] === value) {
        button.classList.add("bg-primary-container", "text-surface-container-lowest");
        button.classList.remove("text-outline");
      } else {
        button.classList.remove("bg-primary-container", "text-surface-container-lowest");
        button.classList.add("text-outline");
      }
    });
  };

  const applyCurrencyButtons = () => {
    const db = getDb();
    const currency = db.settings.currency || "EUR";
    document.querySelectorAll("[data-currency]").forEach((button) => {
      if (button.dataset.currency === currency) {
        button.classList.add("bg-primary-container", "text-surface-container-lowest");
        button.classList.remove("text-outline");
      } else {
        button.classList.remove("bg-primary-container", "text-surface-container-lowest");
        button.classList.add("text-outline");
      }
    });
  };

  const applyToggleState = () => {
    applySettingButtons();
  };

  const getStatusStyles = (statusLevel) => {
    if (statusLevel === "good") {
      return {
        badge: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
        glow: "text-primary-container"
      };
    }
    if (statusLevel === "warning") {
      return {
        badge: "bg-tertiary-container/10 border-tertiary-container/20 text-tertiary-container",
        glow: "text-tertiary"
      };
    }
    if (statusLevel === "critical") {
      return {
        badge: "bg-error/10 border-error/20 text-error",
        glow: "text-error"
      };
    }
    return {
      badge: "bg-primary-container/10 border-primary-container/30 text-primary-container",
      glow: "text-primary"
    };
  };

  const renderGarageList = () => {
    const list = document.getElementById("garage-list");
    if (!list) {
      return;
    }
    const countLabel = document.getElementById("garage-count");
    const db = getDb();
    const cars = getActiveCars();
    if (countLabel) {
      countLabel.textContent = `${cars.length} vehiculos conectados`;
    }
    list.innerHTML = cars
      .map((car) => {
        const styles = getStatusStyles(car.statusLevel);
        const reportLink = getReportLink(car);
        const image = car.image
          ? `<img class="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-500" src="${car.image}" alt="${car.model}" />`
          : `<div class="w-full h-full bg-surface-container-high flex items-center justify-center text-primary-container font-bold">${car.model.slice(0, 2).toUpperCase()}</div>`;
        return `
        <div class="glass-card rounded-xl overflow-hidden flex flex-col md:flex-row group transition-all duration-300 hover:border-primary/30" data-report-link="${reportLink}">
          <div class="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
            ${image}
            <div class="absolute top-sm left-sm px-md py-xs bg-surface-container-highest/80 backdrop-blur rounded-sm border border-white/10">
              <span class="font-data-mono text-data-mono text-on-surface tracking-widest uppercase">${car.vin}</span>
            </div>
          </div>
          <div class="p-lg flex-1 flex flex-col justify-between">
            <div class="flex justify-between items-start mb-md">
              <div>
                <h3 class="font-headline-md text-headline-md text-on-surface">${car.model}</h3>
                <p class="text-on-surface-variant font-label-sm uppercase tracking-wider">${car.trim}</p>
              </div>
              <div class="flex flex-col items-end">
                <span class="font-display-xl text-headline-lg ${styles.glow}">${car.healthScore}<span class="text-label-sm">%</span></span>
                <span class="text-label-sm font-label-sm text-on-surface-variant uppercase">Health Score</span>
              </div>
            </div>
            <div class="flex justify-end mb-sm">
              <a class="text-[11px] uppercase tracking-[0.2em] text-primary-container hover:text-primary tap-target" href="${reportLink}">Ver informe</a>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-md">
              <div class="bg-surface-container rounded-lg p-sm border border-white/5">
                <span class="text-label-sm font-label-sm text-on-surface-variant block mb-xs uppercase">Bateria</span>
                <div class="flex items-center gap-xs">
                  <span class="material-symbols-outlined text-primary text-[18px]" style="font-variation-settings: 'FILL' 1;">battery_charging_90</span>
                  <span class="font-data-mono text-data-mono text-on-surface">${car.metrics.batteryPct || 0}%</span>
                </div>
              </div>
              <div class="bg-surface-container rounded-lg p-sm border border-white/5">
                <span class="text-label-sm font-label-sm text-on-surface-variant block mb-xs uppercase">Range</span>
                <div class="flex items-center gap-xs">
                  <span class="material-symbols-outlined text-primary text-[18px]">electric_car</span>
                  <span class="font-data-mono text-data-mono text-on-surface" data-unit="distance" data-value="${car.metrics.rangeKm || 0}"></span>
                </div>
              </div>
              <div class="bg-surface-container rounded-lg p-sm border border-white/5">
                <span class="text-label-sm font-label-sm text-on-surface-variant block mb-xs uppercase">Status</span>
                <div class="flex items-center gap-xs">
                  <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span class="font-data-mono text-data-mono text-on-surface">${car.metrics.sensors || "Active"}</span>
                </div>
              </div>
              <div class="rounded-lg p-sm border ${styles.badge} flex items-center justify-center">
                <span class="font-label-sm uppercase tracking-tighter">${car.statusLabel}</span>
              </div>
            </div>
          </div>
        </div>
        `;
      })
      .join("");
    list.querySelectorAll("[data-report-link]").forEach((card) => {
      card.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          return;
        }
        const link = card.dataset.reportLink;
        if (link) {
          window.location.href = link;
        }
      });
    });
    applyUnits();
  };

  const renderDashboardStats = () => {
    const cars = getActiveCars();
    const analyzed = document.querySelector("[data-stat='analyzed']");
    const optimal = document.querySelector("[data-stat='optimal']");
    const warning = document.querySelector("[data-stat='warning']");
    const critical = document.querySelector("[data-stat='critical']");
    if (analyzed) {
      analyzed.textContent = cars.length;
    }
    if (optimal) {
      optimal.textContent = cars.filter((car) => car.statusLevel === "good").length;
    }
    if (warning) {
      warning.textContent = cars.filter((car) => car.statusLevel === "warning").length;
    }
    if (critical) {
      critical.textContent = cars.filter((car) => car.statusLevel === "critical").length;
    }
  };

  const renderDashboardVehicles = () => {
    const container = document.getElementById("dashboard-vehicles");
    if (!container) {
      return;
    }
    const cars = getActiveCars();
    container.innerHTML = cars
      .map((car) => {
        const styles = getStatusStyles(car.statusLevel);
        const reportLink = getReportLink(car);
        return `
        <a class="bg-surface-container rounded-xl border border-outline-variant overflow-hidden flex flex-col group hover:border-primary-container/50 transition-colors" href="${reportLink}">
          <div class="h-48 relative overflow-hidden">
            <img alt="${car.model}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="${car.image}" />
            <div class="absolute top-sm right-sm ${styles.badge} px-2 py-1 rounded-sm font-label-sm text-label-sm backdrop-blur-md">
              ${car.statusLabel.toUpperCase()}
            </div>
          </div>
          <div class="p-md flex flex-col gap-sm">
            <div class="flex justify-between items-center">
              <h3 class="font-body-lg text-body-lg text-on-surface font-semibold">${car.model}</h3>
              <span class="font-data-mono text-data-mono ${styles.glow}">${car.healthScore}%</span>
            </div>
            <div class="w-full h-2 bg-surface-variant rounded-full overflow-hidden">
              <div class="h-full bg-primary w-[${car.healthScore}%]"></div>
            </div>
            <div class="flex gap-md mt-sm border-t border-outline-variant/30 pt-sm">
              <div class="flex flex-col">
                <span class="font-label-sm text-label-sm text-on-surface-variant">Bateria</span>
                <span class="font-data-mono text-data-mono text-on-surface">${car.metrics.batteryPct || 0}%</span>
              </div>
              <div class="flex flex-col">
                <span class="font-label-sm text-label-sm text-on-surface-variant">Range</span>
                <span class="font-data-mono text-data-mono text-on-surface" data-unit="distance" data-value="${car.metrics.rangeKm || 0}"></span>
              </div>
            </div>
          </div>
        </a>
        `;
      })
      .join("");
    applyUnits();
  };

  const renderSettingsGarageList = () => {
    const list = document.getElementById("settings-garage-list");
    if (!list) {
      return;
    }
    const db = getDb();
    const cars = getActiveCars();
    list.innerHTML = cars
      .map(
        (car) => `
        <div class="group flex items-center justify-between p-md bg-surface-container-low rounded-xl hover:bg-surface-container-high transition-colors border border-outline-variant/10" data-removable>
          <div class="flex items-center gap-4">
            <div class="p-2 bg-primary-container/10 rounded-lg text-primary-container">
              <span class="material-symbols-outlined">directions_car</span>
            </div>
            <div>
              <p class="font-body-md text-on-surface font-semibold">${car.model}</p>
              <p class="font-data-mono text-[12px] text-outline">VIN: ${car.vin}</p>
            </div>
          </div>
          <button class="group-hover:opacity-100 text-error transition-opacity tap-target" data-action="remove-item" data-car-id="${car.id}" style="color: #E53E3E;" type="button">
            <span class="material-symbols-outlined">delete</span>
          </button>
        </div>
      `
      )
      .join("");

    list.querySelectorAll("[data-action='remove-item']").forEach((button) => {
      button.addEventListener("click", () => {
        const db = getDb();
        const carId = button.dataset.carId;
        const car = db.cars.find((item) => item.id === carId);
        if (car) {
          car.isActive = false;
          car.reportGenerated = false;
        }
        db.history = (db.history || []).filter((item) => !item.url.includes(`car=${carId}`));
        saveDb();
        renderSettingsGarageList();
        renderGarageList();
        renderDashboardVehicles();
        renderDashboardStats();
        renderSettingsStats();
        showToast("Vehiculo ocultado.", "success");
      });
    });
  };

  const renderSettingsStats = () => {
    const db = getDb();
    const reports = document.querySelector("[data-settings-stat='reports']");
    const alerts = document.querySelector("[data-settings-stat='alerts']");
    const activeCars = getActiveCars();
    if (reports) {
      reports.textContent = activeCars.length;
    }
    if (alerts) {
      alerts.textContent = activeCars.filter((car) =>
        ["warning", "critical"].includes(car.statusLevel)
      ).length;
    }
  };

  const renderUserInfo = () => {
    const db = getDb();
    const user = db.users[0];
    const userName = document.querySelector("[data-user-name]");
    const userEmail = document.querySelector("[data-user-email]");
    if (userName) {
      userName.textContent = user.name;
    }
    if (userEmail) {
      userEmail.textContent = user.email;
    }
    const profileInput = document.querySelector("#profile-form input[name='name']");
    if (profileInput) {
      profileInput.value = user.name;
    }
  };

  let currentReportCar = null;

  const renderReport = () => {
    const reportId = body ? body.dataset.reportId : "";
    const params = new URLSearchParams(window.location.search);
    const queryId = params.get("car");
    const targetId = queryId || reportId;
    if (!targetId) {
      return;
    }
    const db = getDb();
    const car = db.cars.find((item) => item.id === targetId);
    if (!car) {
      return;
    }
    currentReportCar = car;
    const report = car.report || {};
    const model = document.querySelector("[data-report-field='model']");
    const score = document.querySelector("[data-report-field='score']");
    const status = document.querySelector("[data-report-field='status']");
    const marketValue = document.querySelector("[data-report-field='marketValue']");
    const marketDelta = document.querySelector("[data-report-field='marketDelta']");
    const tirePressure = document.querySelector("[data-report-field='tirePressure']");
    const battery = document.querySelector("[data-report-field='batteryPct']");

    if (model) {
      model.textContent = car.model;
    }
    if (score) {
      score.textContent = `${car.healthScore}%`;
    }
    if (status) {
      status.textContent = report.statusLabel || car.statusLabel;
    }
    if (marketValue && typeof report.marketValue === "number") {
      marketValue.textContent = formatCurrencyValue(report.marketValue);
    }
    if (marketDelta && typeof report.marketDelta === "number") {
      marketDelta.textContent = `${formatCurrencyDelta(report.marketDelta)} sobre la media`;
    }
    if (tirePressure && typeof report.tirePressureBar === "number") {
      tirePressure.dataset.value = report.tirePressureBar;
    }
    if (battery && typeof report.batteryPct === "number") {
      battery.textContent = `${report.batteryPct}%`;
    }
    applyProjectionCosts();
  };

  const init = async () => {
    await loadDb();
    setActiveNav();
    handleVisualInput();
    handleDocInput();
    handleAudioCapture();
    handleEngineVideoInput();
    handleAnalysisFlow();
    handleCameraModal();
    handleAuthForms();
    handleActionButtons();
    handleSettingButtons();
    handleUnitButtons();
    handleCurrencyButtons();
    handleGarageModal();
    handleProfileModal();
    renderHistory();
    renderGarageList();
    renderDashboardVehicles();
    renderDashboardStats();
    renderSettingsGarageList();
    renderSettingsStats();
    renderUserInfo();
    renderReport();
    applyUnitButtons();
    applyCurrencyButtons();
    applyToggleState();
    applyProjectionCosts();
    applyUnits();
    updateCaptureProgress();
  };

  document.addEventListener("DOMContentLoaded", init);
})();
