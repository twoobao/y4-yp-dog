import { Button } from "@/components/Button";
import {
  BehaviourTrendCardAnalytics,
  BehaviourTrendCardBehavioural,
} from "@/components/BehaviourTrendCard";
import { CreateAlbumCard } from "@/components/CreateAlbumCard";
import { DatePill } from "@/components/DatePill";
import { GalleryAlbumCard } from "@/components/GalleryAlbumCard";
import {
  BARK_CLIP_PLAYLIST_ITEMS,
  VideoPlaylist,
  VideoPlaylistOpened,
} from "@/components/VideoPlaylist";
import { AlertMessage } from "@/components/AlertMessage";
import { AnalyticsGlance, AnalyticsGlanceStack } from "@/components/AnalyticsGlance";
import { SeparatePageHeader } from "@/components/SeparatePageHeader";
import { Trend } from "@/components/StressTrend";

export function ComponentPreview() {
  return (
    <main className="preview-page">
      <section className="design-group" aria-labelledby="figma-add-album-card">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-add-album-card">
            Pop up card
          </h1>
          <p className="design-group__meta">
            Create album card · 380:359, Pop up card · 575:1869, Yes / No gallery · 596:2829
          </p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div
            className="design-group__row"
            style={{ alignItems: "flex-start", flexWrap: "wrap", gap: 24 }}
          >
            <div className="design-group__cell">
              <p className="design-group__label">create album card (original variant)</p>
              <CreateAlbumCard variant="createAlbumCard" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">pop up stress card edited</p>
              <CreateAlbumCard variant="popUpStressCardEdited" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">pop up stress card editing</p>
              <CreateAlbumCard variant="popUpStressCardEditing" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">pop up yes no (gallery · 596:2829)</p>
              <CreateAlbumCard variant="popUpYesNo" />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-gallery-album-card">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-gallery-album-card">
            Gallery album card
          </h1>
          <p className="design-group__meta">
            Figma · node 305:326 — tab default (yellow) vs alert (red tab)
          </p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div className="design-group__row" style={{ alignItems: "flex-start" }}>
            <div className="design-group__cell">
              <p className="design-group__label">not alert</p>
              <GalleryAlbumCard variant="default" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">true alert</p>
              <GalleryAlbumCard variant="alertTab" />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-icon-buttons">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-icon-buttons">
            Icon buttons
          </h1>
          <p className="design-group__meta">
            Figma · node 327:242 — circle (mic / delete), capsule (triple mic)
          </p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div className="design-group__row">
            <div className="design-group__cell">
              <p className="design-group__label">Default · mic</p>
              <Button
                kind="icon-circle"
                tone="primary"
                icon="mic"
                aria-label="Microphone"
              />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Delete · danger</p>
              <Button
                kind="icon-circle"
                tone="danger"
                icon="delete"
                aria-label="Delete"
              />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Multiple · capsule</p>
              <Button
                kind="icon-capsule"
                layout="triple-mic"
                aria-label="Multi microphone control"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-word-tags">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-word-tags">
            Word / tag pills
          </h1>
          <p className="design-group__meta">
            Figma · node 301:280 — Add / Alert variants
          </p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div className="design-group__grid">
            <div className="design-group__cell">
              <p className="design-group__label">Default · Add</p>
              <Button kind="pill-text" pill="add" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">not alert · outline</p>
              <Button kind="pill-text" pill="alertOutline" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Variant6 · small</p>
              <Button kind="pill-text" pill="alertOutlineSm" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">true alert · danger</p>
              <Button kind="pill-text" pill="alertDanger" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">word box · light</p>
              <Button kind="pill-text" pill="alertLight" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">album card name</p>
              <Button kind="pill-text" pill="alertAlbumTitle" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">dropdown button</p>
              <Button kind="pill-text" pill="dropdownButton" />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-gallery-tag">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-gallery-tag">
            Gallery card word tag
          </h1>
          <p className="design-group__meta">Figma · node 301:220</p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div className="design-group__row">
            <div className="design-group__cell">
              <p className="design-group__label">Count chip</p>
              <Button kind="gallery-tag">127 photos</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-analytics-glance">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-analytics-glance">
            Analytics glance
          </h1>
          <p className="design-group__meta">Figma · node 542:1165</p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div className="design-group__row" style={{ alignItems: "flex-start", gap: 32 }}>
            <div className="design-group__cell">
              <p className="design-group__label">Stack (default order)</p>
              <AnalyticsGlanceStack />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Single · looks good</p>
              <AnalyticsGlance variant="looksGood" />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-alert-message">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-alert-message">
            Alert message
          </h1>
          <p className="design-group__meta">Figma · node 608:2876</p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div className="design-group__row">
            <div className="design-group__cell">
              <p className="design-group__label">Default copy</p>
              <AlertMessage message="Bjorn has high frequent shaking" />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="analytics-cards">
        <header className="design-group__header">
          <h1 className="design-group__title" id="analytics-cards">
            Analytics cards
          </h1>
          <p className="design-group__meta">Existing preview · behaviour tiles</p>
        </header>
        <div className="design-group__body">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <article className="analytics-card">
              <div className="analytics-card-content analytics-card-content--yellow">
                <h2 className="analytics-heading">Behaviour</h2>
                <p className="analytics-subtitle">Looks great recently!</p>
              </div>
              <div className="analytics-action">
                <span
                  className="analytics-arrow"
                  role="img"
                  aria-label="Open details"
                />
              </div>
            </article>

            <article className="analytics-card">
              <div className="analytics-card-content analytics-card-content--red">
                <h2 className="analytics-heading">Behaviour</h2>
                <p className="analytics-subtitle">Looks great recently!</p>
              </div>
              <div className="analytics-action">
                <span
                  className="analytics-arrow"
                  role="img"
                  aria-label="Open details"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="joystick-block">
        <header className="design-group__header">
          <h1 className="design-group__title" id="joystick-block">
            Joystick controls
          </h1>
          <p className="design-group__meta">
            Mic &amp; camera use shared <code>Button</code> (icon-circle); d-pad
            is layout chrome
          </p>
        </header>
        <div className="design-group__body">
          <div className="joystick-controls">
            <Button
              kind="icon-circle"
              tone="primary"
              icon="mic"
              aria-label="Microphone"
            />

            <div className="dpad">
              <div className="dpad-base" aria-hidden="true" />
              <div className="dpad-center" aria-hidden="true" />
              <span className="dpad-arrow dpad-arrow--up" aria-hidden="true" />
              <span
                className="dpad-arrow dpad-arrow--down"
                aria-hidden="true"
              />
              <span
                className="dpad-arrow dpad-arrow--left"
                aria-hidden="true"
              />
              <span
                className="dpad-arrow dpad-arrow--right"
                aria-hidden="true"
              />
            </div>

            <Button
              kind="icon-circle"
              tone="primary"
              icon="camera"
              aria-label="Camera"
            />
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-video-playlist">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-video-playlist">
            Video playlist (behavioural &amp; clip variants)
          </h1>
          <p className="design-group__meta">
            Behavioural · 427:751 — Stress clip · 572:1455 — Bark clip · 572:1512 — Pop up
            playlist · 575:1741
          </p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div
            className="design-group__row"
            style={{ alignItems: "flex-start", flexWrap: "wrap", gap: 24 }}
          >
            <div className="design-group__cell">
              <p className="design-group__label">Behavioural clip · collapsed</p>
              <VideoPlaylist clipVariant="behavioural" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Behavioural clip · opened (427:752)</p>
              <VideoPlaylistOpened />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Stress clip · collapsed</p>
              <VideoPlaylist
                clipVariant="stress"
                items={[
                  { title: "Stress minutes 18 min", detail: "Recovery time 7 min", time: "21:39" },
                  { title: "Stress minutes 18 min", detail: "Recovery time 7 min", time: "18:44" },
                  { title: "Stress minutes 18 min", detail: "Recovery time 7 min", time: "11:22" },
                ]}
              />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Stress clip · opened</p>
              <VideoPlaylist
                clipVariant="stress"
                defaultOpened
                items={[
                  { title: "Stress minutes 18 min", detail: "Recovery time 7 min", time: "21:39" },
                  { title: "Stress minutes 18 min", detail: "Recovery time 7 min", time: "18:44" },
                  { title: "Stress minutes 18 min", detail: "Recovery time 7 min", time: "11:22" },
                ]}
              />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Bark clip · collapsed</p>
              <VideoPlaylist clipVariant="bark" items={BARK_CLIP_PLAYLIST_ITEMS} />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Bark clip · opened</p>
              <VideoPlaylist
                clipVariant="bark"
                defaultOpened
                items={BARK_CLIP_PLAYLIST_ITEMS}
              />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">pop up playlist · opened</p>
              <VideoPlaylist clipVariant="popUpPlaylist" defaultOpened />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-date-pill">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-date-pill">
            Date variants
          </h1>
          <p className="design-group__meta">Figma · node 337:381</p>
        </header>
        <div className="design-group__body design-group__body--dark">
          <div className="design-group__row">
            <DatePill variant="notToday" />
            <DatePill variant="today" />
            <DatePill variant="miniDate" dateLabel="5" />
            <DatePill variant="miniDateActive" dateLabel="5" />
          </div>
        </div>
      </section>

      <section
        className="design-group design-group--behaviour-preview"
        aria-labelledby="figma-behaviour-trend"
      >
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-behaviour-trend">
            Behaviour trend card
          </h1>
          <p className="design-group__meta">
            Figma · node 385:1372 — Analytics (Week / Day) vs Behavioural (Week / Day / Month)
          </p>
        </header>
        <div className="design-group__body design-group__body--behaviour-preview">
          <div
            className="design-group__row design-group__row--behaviour"
            style={{ alignItems: "flex-start", flexWrap: "wrap", gap: 24 }}
          >
            <div className="design-group__cell">
              <p className="design-group__label">Analytics page</p>
              <BehaviourTrendCardAnalytics />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Behavioural page</p>
              <BehaviourTrendCardBehavioural />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-separate-page-header">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-separate-page-header">
            Separate page header
          </h1>
          <p className="design-group__meta">Figma · node 553:2278</p>
        </header>
        <div className="design-group__body design-group__body--behaviour-preview">
          <div
            className="design-group__row"
            style={{ alignItems: "flex-start", flexWrap: "wrap", gap: 24 }}
          >
            <div className="design-group__cell">
              <p className="design-group__label">Stress</p>
              <SeparatePageHeader variant="stress" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Bark</p>
              <SeparatePageHeader variant="bark" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">Behaviour</p>
              <SeparatePageHeader variant="behaviour" />
            </div>
          </div>
        </div>
      </section>

      <section className="design-group" aria-labelledby="figma-stress-trend">
        <header className="design-group__header">
          <h1 className="design-group__title" id="figma-stress-trend">
            Trend
          </h1>
          <p className="design-group__meta">
            Weeks 1–5 x-axis; horizontal month scroll (2024 → current); same snap/sticky track as behaviour month
          </p>
        </header>
        <div className="design-group__body design-group__body--behaviour-preview">
          <div
            className="design-group__row"
            style={{ alignItems: "flex-start", flexWrap: "wrap", gap: 24 }}
          >
            <div className="design-group__cell">
              <p className="design-group__label">stress</p>
              <Trend variant="stress" />
            </div>
            <div className="design-group__cell">
              <p className="design-group__label">bark</p>
              <Trend variant="bark" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
