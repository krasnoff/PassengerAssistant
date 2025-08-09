import { StyleSheet } from "react-native";
import { isRTL } from "../types/is-rtl";

export const styles = StyleSheet.create({
  safe: { 
    flex: 1, 
    backgroundColor: "#0b141a"
  }, // dark chat bg (WhatsApp-like)
  flex: { flex: 1 },
  container: { flex: 1 },
  listContent: { paddingVertical: 8, paddingHorizontal: 12 },
  row: {
    flexDirection: isRTL ? "row-reverse" : "row",
    alignItems: "flex-end",
    marginVertical: 2,
  },
  meRow: { justifyContent: "flex-end" },
  themRow: { justifyContent: "flex-start" },

  avatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 6,
  },

  bubble: {
    maxWidth: "80%",
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 6,
    borderRadius: 16,
  },
  meBubble: {
    backgroundColor: "#005c4b", // WhatsApp outgoing green (dark)
    marginLeft: 40,
    marginRight: 4,
  },
  themBubble: {
    backgroundColor: "#202c33", // WhatsApp incoming gray (dark)
    marginRight: 40,
    marginLeft: 4,
  },
  meCorner: { borderTopRightRadius: 4 },
  themCorner: { borderTopLeftRadius: 4 },

  messageText: {
    color: "#e9edef",
    fontSize: 16,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  timeText: {
    color: "#9aa0a6",
    fontSize: 11,
    marginLeft: "auto",
  },
  errorText: {
    color: "#ef4444",
    fontSize: 12,
  },

  separatorWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
    gap: 8,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#2a3942",
  },
  separatorText: {
    color: "#9aa0a6",
    fontSize: 12,
    backgroundColor: "#0b141a",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    overflow: "hidden",
  },

  typingWrap: {
    flexDirection: "row",
    alignSelf: "flex-start",
    backgroundColor: "#202c33",
    marginLeft: 12,
    marginBottom: 6,
    padding: 8,
    borderRadius: 16,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#cfd8dc",
  },

  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#1f2c33",
    backgroundColor: "#111b21",
    marginBottom: 6,
  },
  inputWrap: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: "#202c33",
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  input: {
    color: "#e9edef",
    fontSize: 16,
    padding: 0,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1f2c33",
  },
  sendBtn: {
    height: 40,
    minWidth: 40,
    paddingHorizontal: 10,
    borderRadius: 20,
    backgroundColor: "#128c7e",
    alignItems: "center",
    justifyContent: "center",
  },
  sendBtnDisabled: {
    backgroundColor: "#1f2c33",
  },
});