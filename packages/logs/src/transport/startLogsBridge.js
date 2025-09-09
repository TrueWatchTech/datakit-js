import { LifeCycleEventType, getEventBridge } from '@truewatchtech/browser-core'
export function startLogsBridge(lifeCycle) {
  const bridge = getEventBridge()

  lifeCycle.subscribe(
    LifeCycleEventType.LOG_COLLECTED,
    function (serverLogsEvent) {
      bridge.send('log', serverLogsEvent)
    }
  )
}
