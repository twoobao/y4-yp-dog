import { useCallback, useId, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";
import {
  getOnboardingActionsRowStyles,
  getOnboardingActionsStyles,
  getOnboardingCheckboxLabelStyles,
  getOnboardingCheckboxRowStyles,
  getOnboardingCheckboxStyles,
  getOnboardingContentColumnStyles,
  getOnboardingContentStyles,
  getOnboardingFieldLabelStyles,
  getOnboardingFieldStackStyles,
  getOnboardingFrameStyles,
  getOnboardingHelperTextStyles,
  getOnboardingLeadStyles,
  getOnboardingProgressDotStyles,
  getOnboardingProgressRowStyles,
  getOnboardingRootStyles,
  getOnboardingScrollStyles,
  getOnboardingSelectStyles,
  getOnboardingFolderBodyStyles,
  getOnboardingFolderTabRowStyles,
  getOnboardingFolderTabStyles,
  getOnboardingFolderWrapStyles,
  getOnboardingTextInputStyles,
  getOnboardingTitleStyles,
} from "./OnboardingPage.styles";

export const STORAGE_PET_NAME = "figma-onboarding-pet-name";
export const STORAGE_DONE = "figma-onboarding-complete";
export const STORAGE_USER_NAME = "figma-onboarding-user-name";
export const STORAGE_USER_EMAIL = "figma-onboarding-user-email";
export const STORAGE_PET_SPECIES = "figma-onboarding-pet-species";
export const STORAGE_PET_BREED = "figma-onboarding-pet-breed";
export const STORAGE_PET_SEX = "figma-onboarding-pet-sex";
export const STORAGE_PET_AGE = "figma-onboarding-pet-age";
export const STORAGE_DEVICE_CONNECTED = "figma-onboarding-device-connected";
export const STORAGE_NOTIFICATIONS = "figma-onboarding-notifications-enabled";

const SETUP_TABS = [
  { id: "user", label: "User", aria: "User profile" },
  { id: "pet", label: "Pet", aria: "Pet profile" },
  { id: "device", label: "Device", aria: "Device connection" },
  { id: "notifications", label: "Alerts", aria: "Notifications and permissions" },
] as const;

type SetupTabId = (typeof SETUP_TABS)[number]["id"];

const SPECIES_OPTIONS = ["", "Dog", "Cat", "Other"] as const;
const SEX_OPTIONS = ["", "Female", "Male", "Prefer not to say", "Unknown"] as const;

/**
 * Welcome → folder-style tabbed setup (User · Pet · Device · Alerts) in the 390×844 phone frame.
 */
export function OnboardingPage() {
  const navigate = useNavigate();
  const baseId = useId();
  const [phase, setPhase] = useState<0 | 1>(0);
  const [activeTab, setActiveTab] = useState<SetupTabId>("user");

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [petName, setPetName] = useState("");
  const [petSpecies, setPetSpecies] = useState<string>("");
  const [petBreed, setPetBreed] = useState("");
  const [petSex, setPetSex] = useState<string>("");
  const [petAge, setPetAge] = useState("");
  const [deviceConnected, setDeviceConnected] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const goToSetup = useCallback(() => setPhase(1), []);
  const goToWelcome = useCallback(() => setPhase(0), []);

  const persistAndFinish = useCallback(() => {
    try {
      const trimmedPet = petName.trim();
      if (trimmedPet) {
        sessionStorage.setItem(STORAGE_PET_NAME, trimmedPet);
      }
      sessionStorage.setItem(STORAGE_USER_NAME, userName.trim());
      sessionStorage.setItem(STORAGE_USER_EMAIL, userEmail.trim());
      sessionStorage.setItem(STORAGE_PET_SPECIES, petSpecies);
      sessionStorage.setItem(STORAGE_PET_BREED, petBreed.trim());
      sessionStorage.setItem(STORAGE_PET_SEX, petSex);
      sessionStorage.setItem(STORAGE_PET_AGE, petAge.trim());
      sessionStorage.setItem(STORAGE_DEVICE_CONNECTED, deviceConnected ? "1" : "0");
      sessionStorage.setItem(STORAGE_NOTIFICATIONS, notificationsEnabled ? "1" : "0");
      sessionStorage.setItem(STORAGE_DONE, "1");
    } catch {
      /* ignore */
    }
    navigate("/");
  }, [
    navigate,
    petName,
    userName,
    userEmail,
    petSpecies,
    petBreed,
    petSex,
    petAge,
    deviceConnected,
    notificationsEnabled,
  ]);

  const contentShell =
    phase === 1
      ? { ...getOnboardingContentStyles(), ...getOnboardingContentColumnStyles() }
      : getOnboardingContentStyles();

  return (
    <main style={getOnboardingRootStyles()}>
      <div style={getOnboardingFrameStyles()} data-figma-node="onboarding-folder-tabs">
        <div className="month-h-scroll" style={getOnboardingScrollStyles()}>
          <div style={contentShell}>
            <div style={getOnboardingProgressRowStyles()} aria-hidden>
              <div style={getOnboardingProgressDotStyles(phase === 0)} />
              <div style={getOnboardingProgressDotStyles(phase === 1)} />
            </div>

            {phase === 0 ? (
              <>
                <h1 style={getOnboardingTitleStyles()}>Welcome</h1>
                <p style={getOnboardingLeadStyles()}>
                  Set up your companion profile to unlock the gallery, live view, and health insights —
                  all in one place.
                </p>
              </>
            ) : (
              <>
                <h1 style={getOnboardingTitleStyles()}>Your setup</h1>
                <p style={getOnboardingLeadStyles()}>
                  Open each folder tab for user, pet, camera, and alerts — switch anytime before you
                  finish.
                </p>

                <div style={getOnboardingFolderWrapStyles()}>
                  <div
                    role="tablist"
                    aria-label="Onboarding sections"
                    className="month-h-scroll"
                    style={getOnboardingFolderTabRowStyles()}
                  >
                    {SETUP_TABS.map((tab) => {
                      const selected = activeTab === tab.id;
                      const tabId = `${baseId}-tab-${tab.id}`;
                      const panelId = `${baseId}-panel-${tab.id}`;
                      return (
                        <button
                          key={tab.id}
                          id={tabId}
                          type="button"
                          role="tab"
                          aria-label={`${tab.label}: ${tab.aria}`}
                          aria-selected={selected}
                          aria-controls={panelId}
                          tabIndex={selected ? 0 : -1}
                          style={getOnboardingFolderTabStyles(selected)}
                          onClick={() => setActiveTab(tab.id)}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div style={getOnboardingFolderBodyStyles()}>
                  {activeTab === "user" ? (
                    <div
                      role="tabpanel"
                      id={`${baseId}-panel-user`}
                      aria-labelledby={`${baseId}-tab-user`}
                      style={getOnboardingFieldStackStyles()}
                    >
                      <div>
                        <label style={getOnboardingFieldLabelStyles()} htmlFor={`${baseId}-user-name`}>
                          Your name
                        </label>
                        <input
                          id={`${baseId}-user-name`}
                          type="text"
                          autoComplete="name"
                          placeholder="How we greet you"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          style={getOnboardingTextInputStyles()}
                        />
                      </div>
                      <div>
                        <label style={getOnboardingFieldLabelStyles()} htmlFor={`${baseId}-user-email`}>
                          Email (optional)
                        </label>
                        <input
                          id={`${baseId}-user-email`}
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={userEmail}
                          onChange={(e) => setUserEmail(e.target.value)}
                          style={getOnboardingTextInputStyles()}
                        />
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "pet" ? (
                    <div
                      role="tabpanel"
                      id={`${baseId}-panel-pet`}
                      aria-labelledby={`${baseId}-tab-pet`}
                      style={getOnboardingFieldStackStyles()}
                    >
                      <div>
                        <label style={getOnboardingFieldLabelStyles()} htmlFor={`${baseId}-pet-name`}>
                          Pet name
                        </label>
                        <input
                          id={`${baseId}-pet-name`}
                          type="text"
                          autoComplete="nickname"
                          placeholder="e.g. Bjorn"
                          value={petName}
                          onChange={(e) => setPetName(e.target.value)}
                          style={getOnboardingTextInputStyles()}
                        />
                      </div>
                      <div>
                        <label style={getOnboardingFieldLabelStyles()} htmlFor={`${baseId}-pet-species`}>
                          Species
                        </label>
                        <select
                          id={`${baseId}-pet-species`}
                          value={petSpecies}
                          onChange={(e) => setPetSpecies(e.target.value)}
                          style={getOnboardingSelectStyles()}
                        >
                          {SPECIES_OPTIONS.map((opt) =>
                            opt === "" ? (
                              <option key="_empty" value="">
                                Select…
                              </option>
                            ) : (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ),
                          )}
                        </select>
                      </div>
                      <div>
                        <label style={getOnboardingFieldLabelStyles()} htmlFor={`${baseId}-pet-breed`}>
                          Breed
                        </label>
                        <input
                          id={`${baseId}-pet-breed`}
                          type="text"
                          placeholder="Breed or mix"
                          value={petBreed}
                          onChange={(e) => setPetBreed(e.target.value)}
                          style={getOnboardingTextInputStyles()}
                        />
                      </div>
                      <div>
                        <label style={getOnboardingFieldLabelStyles()} htmlFor={`${baseId}-pet-sex`}>
                          Sex
                        </label>
                        <select
                          id={`${baseId}-pet-sex`}
                          value={petSex}
                          onChange={(e) => setPetSex(e.target.value)}
                          style={getOnboardingSelectStyles()}
                        >
                          {SEX_OPTIONS.map((opt) =>
                            opt === "" ? (
                              <option key="_empty" value="">
                                Select…
                              </option>
                            ) : (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ),
                          )}
                        </select>
                      </div>
                      <div>
                        <label style={getOnboardingFieldLabelStyles()} htmlFor={`${baseId}-pet-age`}>
                          Age
                        </label>
                        <input
                          id={`${baseId}-pet-age`}
                          type="text"
                          inputMode="numeric"
                          autoComplete="bday-year"
                          placeholder="Years or birth year"
                          value={petAge}
                          onChange={(e) => setPetAge(e.target.value)}
                          style={getOnboardingTextInputStyles()}
                        />
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "device" ? (
                    <div
                      role="tabpanel"
                      id={`${baseId}-panel-device`}
                      aria-labelledby={`${baseId}-tab-device`}
                      style={getOnboardingFieldStackStyles()}
                    >
                      <p style={{ ...getOnboardingLeadStyles(), textAlign: "left", marginTop: 0 }}>
                        Pair your camera over Bluetooth so Live and recordings stay in sync with this
                        phone.
                      </p>
                      <Button
                        kind="pill-text"
                        pill={deviceConnected ? "add" : "alertOutline"}
                        type="button"
                        onClick={() => setDeviceConnected((v) => !v)}
                      >
                        {deviceConnected ? "Connected (demo)" : "Connect camera (Bluetooth)"}
                      </Button>
                      <p style={getOnboardingHelperTextStyles()}>
                        This prototype toggles state only — a real build would open the OS Bluetooth
                        flow and show pairing progress.
                      </p>
                    </div>
                  ) : null}

                  {activeTab === "notifications" ? (
                    <div
                      role="tabpanel"
                      id={`${baseId}-panel-notifications`}
                      aria-labelledby={`${baseId}-tab-notifications`}
                      style={getOnboardingFieldStackStyles()}
                    >
                      <p style={{ ...getOnboardingLeadStyles(), textAlign: "left", marginTop: 0 }}>
                        Choose how we reach you about stress, bark, and behaviour alerts.
                      </p>
                      <label style={getOnboardingCheckboxRowStyles()} htmlFor={`${baseId}-notify`}>
                        <input
                          id={`${baseId}-notify`}
                          type="checkbox"
                          checked={notificationsEnabled}
                          onChange={(e) => setNotificationsEnabled(e.target.checked)}
                          style={getOnboardingCheckboxStyles()}
                        />
                        <span style={getOnboardingCheckboxLabelStyles()}>
                          Enable push notifications for important alerts
                        </span>
                      </label>
                      <p style={getOnboardingHelperTextStyles()}>
                        System permission still needs to be granted in a production app; we only store
                        your preference here.
                      </p>
                    </div>
                  ) : null}
                  </div>
                </div>
              </>
            )}

            <div style={getOnboardingActionsStyles()}>
              {phase === 0 ? (
                <Button kind="pill-text" pill="add" type="button" onClick={goToSetup}>
                  Get started
                </Button>
              ) : (
                <div style={getOnboardingActionsRowStyles()}>
                  <Button kind="pill-text" pill="alertOutline" type="button" onClick={goToWelcome}>
                    Back
                  </Button>
                  <Button kind="pill-text" pill="add" type="button" onClick={persistAndFinish}>
                    Finish
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
