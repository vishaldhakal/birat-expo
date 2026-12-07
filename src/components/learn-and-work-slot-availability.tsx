"use client";

import React, { useState } from "react";
import {
  Lock,
  Unlock,
  RefreshCw,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  useGetLearnAndWorkSessions,
  closeSlot,
  reopenSlot,
  SessionSlot,
} from "@/api/learnAndWork";
import { ZONES, EXPO_DAYS, TIME_SLOTS } from "./learn-and-work/constants";

export default function LearnAndWorkSlotAvailability() {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [selectedZoneIndex, setSelectedZoneIndex] = useState<number>(0);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const selectedZone = ZONES[selectedZoneIndex].title;
  const selectedDate = EXPO_DAYS[selectedDayIndex].fullDate;

  const { slots, isLoading, error, mutate } = useGetLearnAndWorkSessions(
    selectedZone,
    selectedDate,
  );

  const handleToggleSlot = async (slot: SessionSlot) => {
    if (slot.is_booked) return;
    setActionError(null);
    setUpdatingCode(slot.code);
    try {
      if (slot.is_closed) {
        await reopenSlot(selectedZone, selectedDate, slot.time);
      } else {
        await closeSlot(selectedZone, selectedDate, slot.time);
      }
      await mutate();
    } catch (err: any) {
      const msg =
        err?.response?.data?.detail ||
        err?.message ||
        "Failed to update slot availability.";
      setActionError(msg);
    } finally {
      setUpdatingCode(null);
    }
  };

  const getStatusBadge = (status: SessionSlot["status"]) => {
    switch (status) {
      case "Available":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Closed":
        return "bg-red-50 text-red-700 border-red-200";
      case "Booked":
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Session Slot Availability
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Close or reopen session slots for any zone and date. Booked slots
            cannot be modified.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {isOpen && (
            <button
              type="button"
              onClick={() => mutate()}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition"
          >
            {isOpen ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Close
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Manage Slots
              </>
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-6 pt-2 border-t border-gray-100">
          {/* Step 1: Select Zone (same UI as booking form) */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
                Select a Skill Zone
              </label>
              <span className="text-xs font-semibold text-blue-600">
                Selected: {selectedZone}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ZONES.map((zone, idx) => {
                const isSelected = selectedZoneIndex === idx;
                return (
                  <button
                    type="button"
                    key={zone.id}
                    onClick={() => setSelectedZoneIndex(idx)}
                    className={`px-3 py-1.5 rounded-2xl text-xs font-semibold transition-all border ${
                      isSelected
                        ? "text-white shadow-sm scale-[1.02]"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200"
                    }`}
                    style={{
                      backgroundColor: isSelected ? zone.color : undefined,
                      borderColor: isSelected ? zone.color : undefined,
                    }}
                  >
                    <span className="font-bold opacity-75 mr-1">{zone.id}.</span>
                    {zone.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Select Date (same UI as booking form) */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                Choose a Date (10 Days of Birat Expo 2026)
              </label>
              <span className="text-xs font-semibold text-blue-600">
                {selectedDate}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {EXPO_DAYS.map((d, idx) => {
                const isSelected = selectedDayIndex === idx;
                return (
                  <button
                    type="button"
                    key={d.dayNum}
                    onClick={() => setSelectedDayIndex(idx)}
                    className={`p-2.5 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm ring-2 ring-blue-300"
                        : "bg-slate-50 text-slate-800 hover:bg-slate-100 border-slate-200"
                    }`}
                  >
                    <span className="block text-sm font-bold font-serif">
                      {d.dateLabel}
                    </span>
                    <span
                      className={`block text-[11px] ${
                        isSelected ? "text-blue-100" : "text-slate-500"
                      }`}
                    >
                      Day {d.dayNum} · {d.poush}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {(error || actionError) && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{actionError || "Failed to load session slots."}</span>
            </div>
          )}

          {/* Step 3: 3 Session Cards */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                  3
                </span>
                Session Time Slots
              </label>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-28 rounded-xl border border-gray-100 bg-gray-50 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TIME_SLOTS.map((ts) => {
                  const apiSlot = slots.find((s) => s.code === ts.id);
                  const slot: SessionSlot = apiSlot
                    ? { ...apiSlot, time: ts.time }
                    : {
                        code: ts.id as "A" | "B",
                        session: `SESSION ${ts.id}`,
                        time: ts.time,
                        capacity: "1 Group (10–20 students)",
                        is_available: true,
                        is_closed: false,
                        is_booked: false,
                        status: "Available",
                      };
                  const isUpdating = updatingCode === slot.code;
                  return (
                    <div
                      key={slot.code}
                      className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                            {slot.session}
                          </span>
                          <p className="text-sm font-bold text-gray-900 mt-0.5">
                            {slot.time}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            1 Group (10–20 students)
                          </p>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadge(
                            slot.status,
                          )}`}
                        >
                          {slot.status}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={slot.is_booked || isUpdating}
                        onClick={() => handleToggleSlot(slot)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                          slot.is_booked
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : slot.is_closed
                              ? "bg-emerald-600 text-white hover:bg-emerald-700"
                              : "bg-red-600 text-white hover:bg-red-700"
                        } disabled:opacity-60`}
                      >
                        {isUpdating ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : slot.is_closed ? (
                          <Unlock className="w-3.5 h-3.5" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" />
                        )}
                        {slot.is_booked
                          ? "Booked (Locked)"
                          : slot.is_closed
                            ? "Reopen Slot"
                            : "Close Slot"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
