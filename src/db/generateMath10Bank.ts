import type { GeneratedQuestion } from './lessons/helpers';
import { lesson01Questions } from './lessons/lesson01';
import { lesson02Questions } from './lessons/lesson02';
import { lesson03Questions } from './lessons/lesson03';
import { lesson04Questions } from './lessons/lesson04';
import { lesson05Questions } from './lessons/lesson05';
import { lesson06Questions } from './lessons/lesson06';
import { lesson07Questions } from './lessons/lesson07';
import { lesson08Questions } from './lessons/lesson08';
import { lesson09Questions } from './lessons/lesson09';
import { lesson10Questions } from './lessons/lesson10';
import { lesson11Questions } from './lessons/lesson11';
import { lesson12Questions } from './lessons/lesson12';
import { lesson13Questions } from './lessons/lesson13';
import { lesson14Questions } from './lessons/lesson14';
import { lesson15Questions } from './lessons/lesson15';
import { lesson16Questions } from './lessons/lesson16';
import { lesson17Questions } from './lessons/lesson17';
import { lesson18Questions } from './lessons/lesson18';
import { lesson19Questions } from './lessons/lesson19';
import { lesson20Questions } from './lessons/lesson20';
import { lesson21Questions } from './lessons/lesson21';
import { lesson22Questions } from './lessons/lesson22';
import { lesson23Questions } from './lessons/lesson23';
import { lesson24Questions } from './lessons/lesson24';
import { lesson25Questions } from './lessons/lesson25';
import { lesson26Questions } from './lessons/lesson26';
import { lesson27Questions } from './lessons/lesson27';

export type { GeneratedQuestion };

export function generateAllMath10Questions(): GeneratedQuestion[] {
  return [
    ...lesson01Questions(),
    ...lesson02Questions(),
    ...lesson03Questions(),
    ...lesson04Questions(),
    ...lesson05Questions(),
    ...lesson06Questions(),
    ...lesson07Questions(),
    ...lesson08Questions(),
    ...lesson09Questions(),
    ...lesson10Questions(),
    ...lesson11Questions(),
    ...lesson12Questions(),
    ...lesson13Questions(),
    ...lesson14Questions(),
    ...lesson15Questions(),
    ...lesson16Questions(),
    ...lesson17Questions(),
    ...lesson18Questions(),
    ...lesson19Questions(),
    ...lesson20Questions(),
    ...lesson21Questions(),
    ...lesson22Questions(),
    ...lesson23Questions(),
    ...lesson24Questions(),
    ...lesson25Questions(),
    ...lesson26Questions(),
    ...lesson27Questions(),
  ];
}
