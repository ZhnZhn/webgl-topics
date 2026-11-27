import {
  crGlBuffer,
  crGlAttrib
} from '../gl-fn/fnGL';
import { 
  crTopicLink 
} from './helperFn';

const CoronaSample = {

  valuesForInit : {
    topicLink : crTopicLink()
  },

  createVertices: (target) => {
    const vertices = target.vertices = [
      0.88, -0.25, -0.18,  1, 0, 0, 1,
      0.9, 0.25, 0,        1, 0, 0, 1,
      0.88, -0.25, 0.18,   1, 0, 0, 1,

      0.85, -0.25, 0.29,   1, 1, 0, 1,
      0.78, 0.25, 0.45,    1, 1, 0, 1,
      0.67, -0.25, 0.6,    1, 1, 0, 1,

      0.6, -0.25, 0.67,    0, 1, 0, 1,
      0.45, 0.25, 0.78,    0, 1, 0, 1,
      0.29, -0.25, 0.85,   0, 1, 0, 1,

      0.18, -0.25, 0.88,   0, 1, 1, 1,
      0, 0.25, 0.9,        0, 1, 1, 1,
      -0.18, -0.25, 0.88,  0, 1, 1, 1,

      -0.29, -0.25, 0.85,  0, 0, 1, 1,
      -0.45, 0.25, 0.78,   0, 0, 1, 1,
      -0.6, -0.25, 0.67,   0, 0, 1, 1
    ];

    target.vertexCount = vertices.length / 7

    const { gl, shaderProgram } = target;

    target.buffer = crGlBuffer(gl, new Float32Array(vertices))
    crGlAttrib(
      gl, shaderProgram, "coords", 3,
      Float32Array.BYTES_PER_ELEMENT*7, 0,
      false
    )
    crGlAttrib(
      gl, shaderProgram, "colors", 4,
      Float32Array.BYTES_PER_ELEMENT*7,
      Float32Array.BYTES_PER_ELEMENT*3
    );
  },

  clearBuffers: (target) => {
    const { gl, buffer } = target;
    gl.deleteBuffer(buffer)
  }
};

export default CoronaSample
