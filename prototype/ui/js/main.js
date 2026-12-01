/* main.js — mock entry point: picks the controller for the current page. */
'use strict';
import { initBuilder } from './builder.js';
import { initStudent } from './student.js';
import { initKey } from './key.js';

const page = document.body.dataset.page;
if (page === 'builder') initBuilder();
else if (page === 'student') initStudent();
else if (page === 'key') initKey();
