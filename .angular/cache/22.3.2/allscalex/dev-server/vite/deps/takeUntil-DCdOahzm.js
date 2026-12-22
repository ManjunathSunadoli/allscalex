import { Ca as createOperatorSubscriber, ka as noop, wa as operate } from "./_resource-chunk-oybzLGoU.js";
import { t as innerFrom } from "./innerFrom-Cc8lOrIn.js";
// node_modules/rxjs/dist/esm/internal/operators/takeUntil.js
function takeUntil(notifier) {
	return operate((source, subscriber) => {
		innerFrom(notifier).subscribe(createOperatorSubscriber(subscriber, () => subscriber.complete(), noop));
		!subscriber.closed && source.subscribe(subscriber);
	});
}
export { takeUntil as t };
