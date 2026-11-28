export function getOfflineModuleStatus() {
  return {
    ready: false,
    label: "Experimental",
    message:
      "This web demo does not send Bluetooth messages. Real device-to-device support requires compatible hardware, platform APIs, permissions and testing."
  };
}
