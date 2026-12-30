"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Typography from "@mui/material/Typography";
import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Locale, NewsItem, PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { NewsCard } from "@/components/sections/NewsCard";
import { PageHero } from "@/components/sections/PageHero";
import { PageContainer } from "@/components/ui/PageContainer";
import { Surface } from "@/components/ui/Surface";
import { isNewsCurrent, splitNews, todayIso } from "@/lib/news";

function subscribeToday() {
  return () => undefined;
}

function monthName(month: number, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-GB", {
    month: "long",
  }).format(new Date(2026, month - 1, 1));
}

export function NewsView({ locale, dict }: PageViewProps) {
  const today = useSyncExternalStore(subscribeToday, todayIso, todayIso);
  const items = useMemo(() => dict.news ?? [], [dict.news]);
  const { current, archive } = splitNews(items, today);
  const [month, setMonth] = useState("all");
  const [year, setYear] = useState("all");

  const years = useMemo(
    () => [...new Set(items.map((item) => item.published.slice(0, 4)))].sort().reverse(),
    [items],
  );

  const filtered = items.filter((item) => {
    const itemYear = item.published.slice(0, 4);
    const itemMonth = String(Number(item.published.slice(5, 7)));
    return (year === "all" || itemYear === year) && (month === "all" || itemMonth === month);
  });

  const archiveYears = years
    .map((entry) => ({
      year: entry,
      count: archive.filter((item) => item.published.startsWith(entry)).length,
    }))
    .filter((entry) => entry.count > 0);

  function resetFilters() {
    setMonth("all");
    setYear("all");
  }

  function showYear(nextYear: string) {
    setYear(nextYear);
    setMonth("all");
  }

  return (
    <>
      <PageHero title={dict.newsPage.title} lead={dict.newsPage.lead} />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.news }]} />
      <PageContainer sx={{ py: { xs: 3.5, md: 5 } }}>
        <Box
          sx={{
            display: "grid",
            gap: { xs: 3, md: 4 },
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.7fr) minmax(260px, 0.8fr)" },
            alignItems: "start",
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "primary.main",
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontSize: 12,
                mb: 1,
              }}
            >
              {dict.newsPage.currentTitle}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2.5, fontSize: 17 }}>
              {dict.newsPage.lead}
            </Typography>
            <Box
              sx={{
                display: "grid",
                gap: 1.5,
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                mb: 3,
              }}
            >
              <FormControl fullWidth>
                <InputLabel id="news-month-label">{dict.newsPage.filterMonth}</InputLabel>
                <Select
                  labelId="news-month-label"
                  label={dict.newsPage.filterMonth}
                  value={month}
                  onChange={(event) => setMonth(event.target.value)}
                >
                  <MenuItem value="all">{dict.newsPage.allMonths}</MenuItem>
                  {Array.from({ length: 12 }, (_, index) => {
                    const value = String(index + 1);
                    return (
                      <MenuItem key={value} value={value}>
                        {monthName(index + 1, locale)}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel id="news-year-label">{dict.newsPage.filterYear}</InputLabel>
                <Select
                  labelId="news-year-label"
                  label={dict.newsPage.filterYear}
                  value={year}
                  onChange={(event) => setYear(event.target.value)}
                >
                  <MenuItem value="all">{dict.newsPage.allYears}</MenuItem>
                  {years.map((entry) => (
                    <MenuItem key={entry} value={entry}>
                      {entry}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            {filtered.length > 0 ? (
              <Box sx={{ display: "grid", gap: 2.5 }}>
                {filtered.map((item) => (
                  <NewsCard
                    key={item.id}
                    item={item}
                    locale={locale}
                    dict={dict}
                    archived={!isNewsCurrent(item, today)}
                  />
                ))}
              </Box>
            ) : (
              <Typography color="text.secondary">{dict.newsPage.emptyFilter}</Typography>
            )}
          </Box>

          <Box sx={{ display: "grid", gap: 2 }}>
            <SidebarCard title={dict.newsPage.sidebarCurrent} lead={dict.newsPage.sidebarCurrentLead}>
              {current.length > 0 ? (
                current.map((item) => (
                  <SidebarLink
                    key={item.id}
                    item={item}
                    onClick={() => {
                      setYear(item.published.slice(0, 4));
                      setMonth(String(Number(item.published.slice(5, 7))));
                    }}
                  />
                ))
              ) : (
                <Typography color="text.secondary" sx={{ fontSize: 14 }}>
                  {dict.newsPage.emptyCurrent}
                </Typography>
              )}
              <Button onClick={resetFilters} sx={{ mt: 1.5, justifyContent: "flex-start", px: 0 }}>
                {dict.newsPage.allItems}
              </Button>
            </SidebarCard>

            <SidebarCard title={dict.newsPage.archiveTitle} lead={dict.newsPage.sidebarArchiveLead}>
              {archiveYears.length > 0 ? (
                archiveYears.map((entry) => (
                  <Box
                    key={entry.year}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      py: 0.75,
                    }}
                  >
                    <Button
                      onClick={() => showYear(entry.year)}
                      sx={{ px: 0, minWidth: 0, justifyContent: "flex-start", color: "primary.main" }}
                    >
                      {dict.newsPage.archiveTitle} {entry.year}
                    </Button>
                    <Typography sx={{ fontWeight: 700 }}>{entry.count}</Typography>
                  </Box>
                ))
              ) : (
                <Typography color="text.secondary" sx={{ fontSize: 14 }}>
                  {dict.newsPage.emptyArchive}
                </Typography>
              )}
              <Button onClick={resetFilters} sx={{ mt: 1.5, justifyContent: "flex-start", px: 0 }}>
                {dict.newsPage.allItems}
              </Button>
            </SidebarCard>
          </Box>
        </Box>
      </PageContainer>
    </>
  );
}

function SidebarCard({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <Surface>
      <Typography variant="h6" component="h2" sx={{ mb: 0.75 }}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 1.5, fontSize: 14 }}>
        {lead}
      </Typography>
      {children}
    </Surface>
  );
}

function SidebarLink({ item, onClick }: { item: NewsItem; onClick: () => void }) {
  return (
    <Button
      onClick={onClick}
      sx={{
        display: "block",
        width: "100%",
        textAlign: "left",
        px: 0,
        py: 0.75,
        color: "primary.main",
        fontWeight: 600,
      }}
    >
      {item.title}
    </Button>
  );
}
